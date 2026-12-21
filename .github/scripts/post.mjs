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

/** After a run of ours, or once a proposal of this commit was closed: then another may have what it left. */
export async function post({ read, write, app, run: id, closed, tool = 'klang-feed' }) {
  const pulls = await read.all('/pulls?state=open&base=main&sort=created&direction=asc');
  const run = closed ? null : await read.get(`/actions/runs/${id}`);
  const isGate = run && isOurs(run, FROM.gate);
  if (run && !isGate && !isOurs(run, FROM.mac)) return 'it is no run of ours';
  const head =
    closed ??
    (isGate ? gatedAt(run) : pulls.find(({ number }) => triedAt(run, number))?.head.sha);
  const its = pulls.filter((one) => one.head.sha === head).map(({ number }) => number);
  if (!its.length) return 'it is about nothing that is proposed now';
  return say({ read, write, app, tool, its, head });
}

/**
 * A check is a commit's, whoever proposes it, and anybody can propose anybody's. So it is judged as the first of them that
 * nothing stops: whose it isn't can't stop whose it is, and gets nothing in that they couldn't bring themselves.
 */
async function say({ read, write, app, tool, its, head }) {
  const runsOf = async (of) =>
    (
      await read.all(`/actions/workflows/${of.file}/runs?branch=main&event=${of.event}`, {
        of: ({ workflow_runs: runs }) => runs,
      })
    )
      .filter((run) => isOurs(run, of))
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
  const gates = (await runsOf(FROM.gate)).filter((one) => gatedAt(one) === head);
  const gateOf = async (number) => {
    for (const run of gates) {
      const said = await verdictIn(read, run, `verdict-${number}`);
      if (said?.head === head) return said;
    }
  };
  const judged = [];
  for (const number of its) {
    const gate = await gateOf(number);
    if (gate) judged.push({ number, gate });
  }
  const { number, gate } = judged.find((one) => one.gate.stops?.length === 0) ?? judged[0] ?? { number: its[0] };

  let passes = false;
  let text =
    '**What the gate said of it is gone, or it never answered.** Close this pull request and open it again: then it is looked at anew.\n';
  if (gate) {
    const { others, unread } = await onMacs({ read, runs: await runsOf(FROM.mac), its, head, gate });
    let isRead = !unread;
    let answer;
    try {
      answer = told([gate, ...others], tool);
    } catch {
      answer = told([gate], tool);
      isRead = false;
    }
    passes = answer.passes && isRead;
    text = isRead
      ? answer.text
      : `**What a Mac said of it can’t be read, or is about something else, so it isn’t taken as right.** A reviewer looks at that run, and starts another.\n\n${answer.text}`;
  }
  await write.send('POST', '/check-runs', {
    ...{ name: 'gate', head_sha: head, status: 'completed' },
    conclusion: passes ? 'success' : 'failure',
    output: { title: passes ? 'Nothing stops it' : 'It can’t be merged as it is', summary: text },
  });
  await keep({ read, write, app, number, text });
  const same = `This very commit is proposed in #${number} too, and is looked at there. If it is yours, and that one isn’t meant, close that one; or push a commit of your own here.\n`;
  const rest = its.filter((one) => one !== number);
  for (const other of rest) await keep({ read, write, app, number: other, text: same });
  return [`#${number} ${passes ? 'passes' : 'is stopped'}`, ...rest.map((one) => `#${one} is #${number} again`)].join('; ');
}

/** The jobs of a run on Macs: each has a verdict of its own. */
const KINDS = ['contents', 'ARM64', 'X64'];
/**
 * The newest word of each kind of Mac on what is proposed: on this commit, whoever proposed it, or on one that proposed the
 * very same. A job that ended badly and left no word speaks too: a plug-in may have seen to that, or the time that passed.
 */
async function onMacs({ read, runs, its, head, gate }) {
  const others = [];
  const settled = new Set();
  let unread = false;
  for (const run of runs) {
    if (settled.size === KINDS.length) break;
    const [, of, commit] = /^On a Mac: #(\d+) at ([0-9a-f]{40})$/.exec(run.display_title ?? '') ?? [];
    if (commit !== head && !its.includes(Number(of))) continue;
    const left = [];
    for (const kind of KINDS) left.push([kind, await verdictIn(read, run, `verdict-${of}-${kind}`)]);
    const words = left.filter(([, said]) => said !== undefined);
    const isOfIt = (said) => said?.proposes === gate.proposes && said.id === gate.id;
    // Of what was proposed before, and isn't any more: an older one may be of this again.
    if (commit !== head && words.length && !words.some(([, said]) => isOfIt(said))) continue;
    const failed = words.length === KINDS.length ? new Set() : await failedIn(read, run);
    for (const [kind, said] of left) {
      if (settled.has(kind) || (said === undefined && !failed.has(kind))) continue;
      settled.add(kind);
      if (said !== undefined && isOfIt(said)) others.push(said);
      else unread = true;
    }
  }
  return { others, unread };
}
/** Which of its jobs ended, and not well. One that was never started says nothing. */
async function failedIn(read, run) {
  const { jobs } = await read.get(`/actions/runs/${run.id}/jobs?per_page=100`);
  return new Set(
    jobs.filter(({ status, conclusion }) => status === 'completed' && !['success', 'skipped'].includes(conclusion)).map(({ name }) => name),
  );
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
  const { GITHUB_REPOSITORY: repository, READ_TOKEN, APP_TOKEN, APP, RUN, CLOSED } = process.env;
  const api = process.env.GITHUB_API_URL ?? 'https://api.github.com';
  const [read, write] = [READ_TOKEN, APP_TOKEN].map((token) => github({ api, repository, token }));
  console.log(await post({ read, write, app: APP, run: Number(RUN), closed: CLOSED || undefined }));
}
