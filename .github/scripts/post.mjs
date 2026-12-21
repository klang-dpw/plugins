// Says on a pull request what main's own runs found of it: the check that a merge takes, and the one comment.
//
// It believes a verdict only from a run of main's own workflow, by that run and never by what an artifact is called, as a
// proposal's own workflow may call one the same. And only of the commit that is proposed now. What ran on a Mac beside a
// stranger's plug-in may have been written by that: it can speak against a proposal, and never for it.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const MARK = '<!-- klang: the gate -->';
const KINDS = ['gate', 'contents', 'ARM64', 'X64'];
const FROM = {
  gate: { path: '.github/workflows/gate.yml', event: 'workflow_run' },
  mac: { path: '.github/workflows/on-a-mac.yml', event: 'workflow_dispatch' },
};
const MOST = 5_000_000;

/** GitHub, for one of the two tokens: the one that reads, and the App's, which writes. */
export function github({ api, repository, token }) {
  const headers = {
    authorization: `Bearer ${token}`,
    accept: 'application/vnd.github+json',
    'x-github-api-version': '2022-11-28',
  };
  const ask = async (path, method = 'GET', body) => {
    const answer = await fetch(path.startsWith('http') ? path : `${api}/repos/${repository}${path}`, {
      ...{ method, headers, signal: AbortSignal.timeout(60_000) },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    if (!answer.ok) throw new Error(`${method} ${path}: ${answer.status}`);
    return answer;
  };
  return {
    get: async (path) => (await ask(path)).json(),
    send: async (method, path, body) => (await ask(path, method, body)).json(),
    bytes: async (path) => {
      const answer = await ask(path);
      if (Number(answer.headers.get('content-length') ?? 0) > MOST) throw new Error('It is too large.');
      const all = Buffer.from(await answer.arrayBuffer());
      if (all.length > MOST) throw new Error('It is too large.');
      return all;
    },
  };
}

/**
 * Whether a run is main's own: of its file, on its branch, in this repository, and started as that is. And where a
 * stranger's plug-in ran in it, about this very pull request: that could give its answer another's name.
 */
export function isOurs(run, kind, number) {
  const { path, event } = kind === 'gate' ? FROM.gate : FROM.mac;
  return (
    run.path?.split('@')[0] === path &&
    run.event === event &&
    run.head_branch === 'main' &&
    run.head_repository?.id === run.repository?.id &&
    (kind === 'gate' || run.display_title === `On a Mac: #${number}`)
  );
}

/** The newest verdict of each kind on this pull request, from a run that is ours. */
async function verdictsOn(read, number, head) {
  const found = [];
  for (const kind of KINDS) {
    const name = `verdict-${number}-${kind}`;
    const { artifacts } = await read.get(`/actions/artifacts?per_page=100&name=${name}`);
    const newest = artifacts
      .filter((one) => !one.expired && one.name === name)
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
    for (const one of newest) {
      if (!isOurs(await read.get(`/actions/runs/${one.workflow_run.id}`), kind, number)) continue;
      const verdict = unpacked(await read.bytes(`/actions/artifacts/${one.id}/zip`));
      // Of what was proposed before.
      if (verdict?.head === head) found.push({ kind, verdict });
      break;
    }
  }
  return found;
}
function unpacked(zip) {
  const work = mkdtempSync(join(tmpdir(), 'verdict-'));
  try {
    const at = join(work, 'verdict.zip');
    writeFileSync(at, zip);
    const text = execFileSync('unzip', ['-p', at, 'verdict.json'], { maxBuffer: MOST });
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
    return { passes: true, text: execFileSync(tool, ['comment', ...files], { encoding: 'utf8' }) };
  } catch (error) {
    if (error.status !== 1 || !error.stdout) throw error;
    return { passes: false, text: error.stdout };
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

export async function post({ read, write, app, run, tool = 'klang-feed' }) {
  const { artifacts } = await read.get(`/actions/runs/${run}/artifacts`);
  const [, number] =
    artifacts.map(({ name }) => /^verdict-(\d{1,9})-\w+$/.exec(name)).find(Boolean) ?? [];
  // A run for a proposal that is closed, or changed since.
  if (!number) return 'nothing to say';
  const { state, head } = await read.get(`/pulls/${number}`);
  if (state !== 'open') return 'it is closed';
  const all = await verdictsOn(read, number, head.sha);
  const gate = all.find(({ kind }) => kind === 'gate');
  if (!gate) return 'the gate has not looked at it as it is now';
  // Where one of the others can't be read as a verdict, the gate's own still counts.
  const others = all.filter((one) => one !== gate && one.verdict.base && one.verdict.id === gate.verdict.id);
  let said;
  const same = others.map(({ verdict }) => ({ ...verdict, base: gate.verdict.base }));
  try {
    said = told([gate.verdict, ...same], tool);
  } catch {
    const { text } = told([gate.verdict], tool);
    said = { passes: false, text: `${text}\nWhat a Mac said of it can’t be read, so it is not taken as right.\n` };
  }
  const { passes, text } = said;
  await write.send('POST', '/check-runs', {
    ...{ name: 'gate', head_sha: head.sha, status: 'completed' },
    conclusion: passes ? 'success' : 'failure',
    output: { title: passes ? 'Nothing stops it' : 'It can’t be merged as it is', summary: text },
  });
  const body = `${MARK}\n${text}`;
  const mine = [];
  for (let page = 1; page <= 10; page += 1) {
    const comments = await read.get(`/issues/${number}/comments?per_page=100&page=${page}`);
    mine.push(...comments.filter((one) => one.user?.login === `${app}[bot]` && one.body?.startsWith(MARK)));
    if (comments.length < 100) break;
  }
  if (mine[0]) await write.send('PATCH', `/issues/comments/${mine[0].id}`, { body });
  else await write.send('POST', `/issues/${number}/comments`, { body });
  return passes ? 'it passes' : 'it is stopped';
}

if (import.meta.main) {
  const { GITHUB_REPOSITORY: repository, READ_TOKEN, APP_TOKEN, APP, RUN } = process.env;
  const api = process.env.GITHUB_API_URL ?? 'https://api.github.com';
  const [read, write] = [READ_TOKEN, APP_TOKEN].map((token) => github({ api, repository, token }));
  console.log(await post({ read, write, app: APP, run: Number(RUN) }));
}
