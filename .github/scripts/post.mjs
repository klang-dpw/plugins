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
  if (run && !isOurs(run, FROM.gate) && !isOurs(run, FROM.mac)) return 'it is no run of ours';
  const past = history(read);
  const isOpen = (sha) => pulls.some((one) => one.head.sha === sha);
  const headsOf = async () => {
    if (closed || isOurs(run, FROM.gate)) return [closed ?? gatedAt(run)].filter(isOpen);
    const { number, commit } = tryOf(run);
    const its = new Set([commit, pulls.find((one) => one.number === number)?.head.sha].filter(isOpen));
    // Sent again while it was tried, by another number and commit: a no is of that, too.
    const { proposes } = (run.conclusion !== 'success' && (await past.proposalAt(commit))) || {};
    for (const sha of proposes ? new Set(pulls.map((one) => one.head.sha)) : [])
      if ((await past.proposalAt(sha))?.proposes === proposes) its.add(sha);
    return [...its];
  };
  const said = [];
  for (const head of await headsOf()) {
    const its = pulls.filter((one) => one.head.sha === head).map(({ number }) => number);
    said.push(await say({ read, write, app, tool, past, its, head }));
  }
  return said.join('; ') || 'it is about nothing that is proposed now';
}
const tryOf = (run) => {
  const [, number, commit] = /^On a Mac: #(\d+) at ([0-9a-f]{40})$/.exec(run.display_title ?? '') ?? [];
  return { number: Number(number), commit };
};

/** What main's own runs left, each asked for once. */
function history(read) {
  const once = (ask, known = new Map()) => (key) => {
    if (!known.has(key)) known.set(key, ask(key));
    return known.get(key);
  };
  const runsOf = once(async (which) => {
    const { file, event } = FROM[which];
    const all = await read.all(`/actions/workflows/${file}/runs?branch=main&event=${event}`, {
      of: ({ workflow_runs: runs }) => runs,
    });
    return all.filter((run) => isOurs(run, FROM[which])).sort((a, b) => b.created_at.localeCompare(a.created_at));
  });
  const leftBy = once(async (id) => {
    const { artifacts } = await read.get(`/actions/runs/${id}/artifacts?per_page=100`);
    return new Map(artifacts.filter(({ expired }) => !expired).map((one) => [one.name, one.id]));
  });
  /** What a run left under this name: a verdict, or null where it is none; undefined where there is nothing. */
  const verdictIn = async (run, name) => {
    const id = (await leftBy(run.id)).get(name);
    return id === undefined ? undefined : unpacked(await read.bytes(`/actions/artifacts/${id}/zip`));
  };
  /** What the gate said of each number that proposed this commit, the newest first. Nobody's plug-in runs beside the gate. */
  const gatedOf = once(async (commit) => {
    const said = new Map();
    for (const run of (await runsOf('gate')).filter((one) => gatedAt(one) === commit))
      for (const name of (await leftBy(run.id)).keys()) {
        const [, number] = /^verdict-(\d+)$/.exec(name) ?? [];
        if (!number || said.has(Number(number))) continue;
        const one = await verdictIn(run, name);
        if (one?.head === commit) said.set(Number(number), one);
      }
    return said;
  });
  const proposalAt = async (commit) => [...(await gatedOf(commit)).values()][0];
  return { runsOf, verdictIn, gatedOf, proposalAt };
}

/**
 * A check is a commit's, whoever proposes it, and anybody can propose anybody's. So it is judged as the first of them that
 * nothing stops: whose it isn't can't stop whose it is, and gets nothing in that they couldn't bring themselves. What each
 * of them has to mend is told to each.
 */
async function say({ read, write, app, tool, past, its, head }) {
  const gated = await past.gatedOf(head);
  const known = its.filter((number) => gated.has(number));
  const number = known.find((one) => gated.get(one).stops?.length === 0) ?? known[0] ?? its[0];
  const macs = gated.has(number) && (await onMacs({ read, past, its, head, gate: gated.get(number) }));
  const wordsFor = (one) => {
    const gate = gated.get(one);
    if (!gate)
      return {
        passes: false,
        text: '**What the gate said of it is gone, or it never answered.** Close this pull request and open it again: then it is looked at anew.\n',
      };
    let { unread } = macs;
    let answer;
    try {
      answer = told([gate, ...macs.others], tool);
    } catch {
      answer = told([gate], tool);
      unread = true;
    }
    return unread
      ? {
          passes: false,
          text: `**What a Mac said of it can’t be read, or is about something else, so it isn’t taken as right.** A reviewer looks at that run, and starts another.\n\n${answer.text}`,
        }
      : answer;
  };
  const { passes, text } = wordsFor(number);
  await write.send('POST', '/check-runs', {
    ...{ name: 'gate', head_sha: head, status: 'completed' },
    conclusion: passes ? 'success' : 'failure',
    output: { title: passes ? 'Nothing stops it' : 'It can’t be merged as it is', summary: text },
  });
  await keep({ read, write, app, number, text });
  // One that the gate has said nothing of yet hears once it has.
  const others = known.filter((one) => one !== number);
  for (const other of others) {
    const same = `This very commit is proposed in #${number} too. A check is a commit’s, so what is above goes by that one.\n`;
    await keep({ read, write, app, number: other, text: `${wordsFor(other).text}\n${same}` });
  }
  return [`#${number} ${passes ? 'passes' : 'is stopped'}`, ...others.map((one) => `#${one} is #${number} again`)].join('; ');
}

/** The jobs of a run on Macs: each has a verdict of its own. */
const KINDS = ['contents', 'ARM64', 'X64'];
const ARCHITECTURE = { ARM64: 'arm64', X64: 'x86_64' };
/** Whether it looked, and doesn't only say that it couldn't: a file that is gone for an hour undoes no word before it. */
const isWord = (kind, { stops = [], levels = [], tried = [], runsOn = [] }) =>
  stops.length > 0 ||
  (kind === 'contents' ? levels.includes(4) : tried.includes(ARCHITECTURE[kind]) || !runsOn.includes(ARCHITECTURE[kind]));
/**
 * The newest word of each kind of Mac on what is proposed: on this commit, whoever proposed it, or on one that proposed the
 * very same. A job that ended badly and left no word speaks too: a plug-in may have seen to that, or the time that passed.
 */
async function onMacs({ read, past, its, head, gate }) {
  const others = [];
  const [settled, heard] = [new Set(), new Set()];
  let unread = false;
  const isOfIt = (said) => said?.proposes === gate.proposes && said.id === gate.id;
  for (const run of await past.runsOf('mac')) {
    if (settled.size === KINDS.length) break;
    const { number: of, commit } = tryOf(run);
    // Under another number and commit it may be the same, sent again. Only a no is worth asking for: a yes is had anew.
    if (commit !== head && !its.includes(of))
      if (!isNo(run) || !isOfIt(await past.proposalAt(commit))) continue;
    const left = [];
    for (const kind of KINDS) left.push([kind, await past.verdictIn(run, `verdict-${of}-${kind}`)]);
    const words = left.filter(([, said]) => said !== undefined);
    // Of what was proposed before, and isn't any more: an older one may be of this again.
    if (commit !== head && words.length && !words.some(([, said]) => isOfIt(said))) continue;
    const failed = words.length === KINDS.length ? new Set() : await failedIn(read, run);
    for (const [kind, said] of left) {
      if (settled.has(kind) || (said === undefined && !failed.has(kind))) continue;
      const isRead = said !== undefined && isOfIt(said);
      if (!isRead) unread = true;
      const isLast = !isRead || isWord(kind, said);
      if (isLast) settled.add(kind);
      // One that couldn't look says why, once.
      if (isRead && (isLast || !heard.has(kind))) others.push(said);
      heard.add(kind);
    }
  }
  return { others, unread };
}
/** As long as the gate's words are kept, by which another commit is known to have proposed the same. */
const KEPT = 30 * 24 * 60 * 60 * 1000;
const isNo = (run) =>
  run.status === 'completed' && run.conclusion !== 'success' && Date.now() - Date.parse(run.created_at) < KEPT;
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
