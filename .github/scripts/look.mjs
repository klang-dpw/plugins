// Has every newer release measured once. `klang-feed newer` said which there are; this starts a job for each that has rested, a
// few at a time: GitHub gives this repository five Macs, and drops a job that has waited a quarter of an hour for one.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { github } from './github.mjs';

const DAY = 864e5;
/** Many makers mend a release the day after. */
const REST = 2 * DAY;
/** What was measured is kept for seven days. */
const KEPT = 6 * DAY;
const AT_ONCE = 4;
const RUNS = '/actions/workflows/bot-measure.yml';

const { GITHUB_API_URL: api = 'https://api.github.com', GITHUB_REPOSITORY, GITHUB_TOKEN: token, PAUSE = '30000' } = process.env;
const ours = github({ api, repository: GITHUB_REPOSITORY, token });
const isGoing = ({ status }) => status !== 'completed';
const pause = (much = 1) => new Promise((done) => setTimeout(done, Number(PAUSE) * much));
/** GitHub fails now and then, and answers a moment later. */
async function again(does, tries = 4) {
  try {
    return await does();
  } catch (problem) {
    if (tries === 1 || /: 4\d\d$/.test(problem.message)) throw problem;
    await pause();
    return again(does, tries - 1);
  }
}
/** Whether it says something of the plugin: it was measured, or can't be. Without a Mac no step of it began. */
async function hasSaid({ id, conclusion }) {
  if (conclusion === 'success') return true;
  const { jobs } = await again(() => ours.get(`/actions/runs/${id}/jobs`));
  return jobs.some(({ steps }) => steps?.length > 0);
}

const newer = readFileSync(process.argv[2], 'utf8')
  .split('\n')
  .flatMap((line) => {
    const [, id, tag] = /^([a-z0-9-]+\/[a-z0-9-]+) (\S+)$/.exec(line) ?? [];
    return id ? [{ id, tag }] : [];
  });
const theirs = (id) => {
  const at = join('publishers', id);
  const newest = Math.max(...readdirSync(at).flatMap((name) => Number(name) || []));
  const { updates } = JSON.parse(readFileSync(join(at, String(newest), 'manifest.json'), 'utf8'));
  return { repository: new URL(updates.repository).pathname.slice(1).replace(/\/$|\.git$/, ''), rolling: updates.rolling };
};
const runs = (since) =>
  again(() =>
    ours.all(`${RUNS}/runs?branch=main&event=workflow_dispatch`, {
      of: ({ workflow_runs }) => workflow_runs,
      enough: (some) => Date.parse(some.at(-1).created_at) < since,
    }),
  );

const now = Date.now();
const known = await runs(now - KEPT);
const due = [];
for (const { id, tag } of newer)
  try {
    const { repository, rolling } = theirs(id);
    const release = await again(() => github({ api, repository, token }).get(`/releases/tags/${encodeURIComponent(tag)}`));
    // One that is remade in its place came out long ago, and its files did not.
    const days = rolling ? release.assets.map(({ updated_at }) => updated_at) : [release.published_at];
    const since = Math.max(...days.map((day) => Date.parse(day)));
    const its = known.filter(
      ({ display_title, created_at }) => display_title === `Bot measures: ${id}` && Date.parse(created_at) > Math.max(since, now - KEPT),
    );
    let isKnown = its.some(isGoing);
    for (const run of its) isKnown ||= await hasSaid(run);
    const why = isKnown ? 'is measured' : now - since < REST ? 'rests' : null;
    console.log(`${id} has ${tag}${why ? `, and ${why}` : ''}`);
    if (!why) due.push(id);
  } catch (problem) {
    console.log(`::warning::${id} was left for tomorrow: ${problem.message}`);
  }
for (const id of due) {
  while ((await runs(now - DAY)).filter(isGoing).length >= AT_ONCE) await pause();
  await again(() => ours.tell('POST', `${RUNS}/dispatches`, { ref: 'main', inputs: { id } }));
  console.log(`${id} is being measured`);
  // GitHub lists a run some seconds after it was asked for.
  await pause(1 / 3);
}
