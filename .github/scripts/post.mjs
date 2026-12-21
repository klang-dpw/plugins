// Says on a pull request what main's own runs found of it: the check that a merge takes, and the one comment.
//
// It believes a verdict only from a run of main's own workflow, and knows by that run's name what it is about: an artifact
// may be called anything, by a proposal's own workflow or by what ran beside a stranger's plug-in. That can speak against
// a proposal, and never for it.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { github } from './github.mjs';

const MARK = '<!-- klang: the gate -->';
const FROM = {
  gate: { file: 'gate.yml', event: 'workflow_run' },
  mac: { file: 'on-a-mac.yml', event: 'workflow_dispatch' },
};

/** Whether a run is main's own: of its file, on its branch, in this repository, and started as that is. */
export const isOurs = (run, { file, event }) =>
  run.path?.split('@')[0] === `.github/workflows/${file}` &&
  run.event === event &&
  run.head_branch === 'main' &&
  run.head_repository?.id === run.repository?.id;
/** What a run is about, by the name main's file gave it as it began: nothing that runs in it changes that. */
const gatedAt = (run) => /^Gate: ([0-9a-f]{40})$/.exec(run.display_title ?? '')?.[1];
const triedAt = (run, number) => {
  const [, its, commit] = /^On a Mac: #(\d+) at ([0-9a-f]{40})$/.exec(run.display_title ?? '') ?? [];
  return Number(its) === number ? commit : undefined;
};

/** What a run left under this name: a verdict, or null where it is none; undefined where there is nothing. */
async function verdictIn(read, run, name) {
  const { artifacts } = await read.get(`/actions/runs/${run.id}/artifacts?per_page=100`);
  const one = artifacts.find((each) => each.name === name && !each.expired);
  return one && unpacked(await read.bytes(`/actions/artifacts/${one.id}/zip`));
}
function unpacked(zip) {
  const work = mkdtempSync(join(tmpdir(), 'verdict-'));
  try {
    const at = join(work, 'verdict.zip');
    writeFileSync(at, zip);
    const text = execFileSync('unzip', ['-p', at, 'verdict.json'], { maxBuffer: 5_000_000 });
    return JSON.parse(text.toString());
  } catch {
    return null;
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

/** What people read, by the tool, which refuses what is no verdict; and whether nothing stops it. */
function told(verdicts, tool) {
  const work = mkdtempSync(join(tmpdir(), 'verdicts-'));
  const files = verdicts.map((one, index) => {
    const at = join(work, `${index}.json`);
    writeFileSync(at, JSON.stringify(one));
    return at;
  });
  try {
    const text = execFileSync(tool, ['comment', ...files], { encoding: 'utf8', stdio: 'pipe' });
    return { passes: true, text };
  } catch (error) {
    if (error.status !== 1 || !error.stdout) throw error;
    return { passes: false, text: error.stdout };
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

export async function post({ read, write, app, run: id, tool = 'klang-feed' }) {
  const run = await read.get(`/actions/runs/${id}`);
  const isGate = isOurs(run, FROM.gate);
  if (!isGate && !isOurs(run, FROM.mac)) return 'it is no run of ours';
  const pulls = await read.all('/pulls?state=open&base=main&sort=created&direction=asc');
  const its = pulls.filter(({ number, head }) =>
    isGate ? head.sha === gatedAt(run) : triedAt(run, number),
  );
  const said = [];
  for (const { number, head } of its)
    said.push(await say({ read, write, app, tool, pulls, number, head }));
  return said.join('; ') || 'it is about nothing that is proposed now';
}

async function say({ read, write, app, tool, pulls, number, head }) {
  // A check is a commit's, whoever proposes it: the first who did has it, and no other proposal's fate is theirs.
  const first = Math.min(...pulls.filter((one) => one.head.sha === head.sha).map((one) => one.number));
  if (first !== number) {
    const text = `This very commit is proposed in #${first} already, and is looked at there. If it is yours, and that one isn’t meant, close that one; or push a commit of your own here.\n`;
    await keep({ read, write, app, number, text });
    return `#${number} is #${first} again`;
  }
  const runsOf = async (of) =>
    (
      await read.all(`/actions/workflows/${of.file}/runs?branch=main&event=${of.event}`, {
        of: ({ workflow_runs: runs }) => runs,
      })
    )
      .filter((run) => isOurs(run, of))
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
  let gate;
  for (const run of (await runsOf(FROM.gate)).filter((one) => gatedAt(one) === head.sha)) {
    gate = await verdictIn(read, run, `verdict-${number}`);
    if (gate) break;
  }
  if (gate?.head !== head.sha) return `the gate has not looked at #${number} as it is now`;

  // The newest word of each kind of Mac, on this commit, or on one that proposed the very same.
  const others = [];
  let unread = false;
  const tried = (await runsOf(FROM.mac)).filter((run) => triedAt(run, number));
  for (const kind of ['contents', 'ARM64', 'X64'])
    for (const run of tried) {
      const verdict = await verdictIn(read, run, `verdict-${number}-${kind}`);
      if (verdict === undefined) continue;
      if (verdict?.proposes === gate.proposes && verdict.id === gate.id) others.push(verdict);
      // Of another commit, it speaks of what isn't proposed any more. Of this one it has to fit.
      else if (triedAt(run, number) === head.sha) unread = true;
      break;
    }
  let answer;
  try {
    answer = told([gate, ...others], tool);
  } catch {
    answer = told([gate], tool);
    unread = true;
  }
  const passes = answer.passes && !unread;
  const text = unread
    ? `**What a Mac said of it can’t be read, or is about something else, so it isn’t taken as right.** A reviewer looks at that run.\n\n${answer.text}`
    : answer.text;
  await write.send('POST', '/check-runs', {
    ...{ name: 'gate', head_sha: head.sha, status: 'completed' },
    conclusion: passes ? 'success' : 'failure',
    output: { title: passes ? 'Nothing stops it' : 'It can’t be merged as it is', summary: text },
  });
  await keep({ read, write, app, number, text });
  return `#${number} ${passes ? 'passes' : 'is stopped'}`;
}
/** The one comment of ours on a pull request, written over. */
async function keep({ read, write, app, number, text }) {
  const body = `${MARK}\n${text}`;
  const isOurComment = (one) => one.user?.login === `${app}[bot]` && one.body?.startsWith(MARK);
  const all = await read.all(`/issues/${number}/comments?`, { enough: (some) => some.some(isOurComment) });
  const mine = all.find(isOurComment);
  if (mine) await write.send('PATCH', `/issues/comments/${mine.id}`, { body });
  else await write.send('POST', `/issues/${number}/comments`, { body });
}

if (import.meta.main) {
  const { GITHUB_REPOSITORY: repository, READ_TOKEN, APP_TOKEN, APP, RUN } = process.env;
  const api = process.env.GITHUB_API_URL ?? 'https://api.github.com';
  const [read, write] = [READ_TOKEN, APP_TOKEN].map((token) => github({ api, repository, token }));
  console.log(await post({ read, write, app: APP, run: Number(RUN) }));
}
