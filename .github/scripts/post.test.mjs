// The job that writes, against a GitHub that answers as its documents say, and the tool itself.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, beforeEach, test } from 'node:test';
import { github } from './github.mjs';
import { post } from './post.mjs';

const work = mkdtempSync(join(tmpdir(), 'post-'));
const [HEAD, BASE, OLD] = ['a', 'b', 'c'].map((each) => each.repeat(40));
const verdict = (more = {}) => ({
  ...{ format: 'klang-verdict/1', tool: { name: 'klang-feed', version: '0' }, at: '2027-01-01T00:00:00Z' },
  ...{ base: BASE, head: HEAD, proposes: '1'.repeat(64), author: 'acme-dev', id: 'acme/gate', revision: 1 },
  ...{ needs: 'reviewer', review: { full: true, why: ['a new plugin'] }, levels: [1, 2, 3, 6] },
  ...{ runsOn: ['arm64', 'x86_64'], tried: [], stops: [], warns: [], unasked: [], notes: [], changes: [], ...more },
});
const ours = { head_branch: 'main', head_repository: { id: 1 }, repository: { id: 1 } };
const GATE = { ...ours, path: '.github/workflows/gate.yml', event: 'workflow_run', display_title: `Gate: ${HEAD}` };
const MAC = {
  ...{ ...ours, path: '.github/workflows/on-a-mac.yml@refs/heads/main', event: 'workflow_dispatch' },
  display_title: `On a Mac: #7 at ${HEAD}`,
};

let server;
let api = '';
let state;
const written = [];
before(async () => {
  server = createServer((request, response) => {
    const url = new URL(request.url, 'http://x');
    const path = url.pathname.replace('/repos/acme/plugins', '');
    const json = (value) => response.end(JSON.stringify(value));
    const page = (all) => {
      const from = 100 * (Number(url.searchParams.get('page') ?? 1) - 1);
      return all.slice(from, from + 100);
    };
    let body = '';
    request.on('data', (part) => { body += part; });
    request.on('end', () => {
      if (request.method !== 'GET') {
        assert.strictEqual(request.headers.authorization, 'Bearer write');
        written.push([request.method, path, JSON.parse(body)]);
        return json({});
      }
      assert.strictEqual(request.headers.authorization, 'Bearer read');
      const [, artifact] = /^\/actions\/artifacts\/(\d+)\/zip$/.exec(path) ?? [];
      const [, run, its] = /^\/actions\/runs\/(\d+)(\/artifacts|\/jobs)?$/.exec(path) ?? [];
      const [, file] = /^\/actions\/workflows\/([\w-]+\.yml)\/runs$/.exec(path) ?? [];
      if (artifact) return response.end(state.runs.flatMap((one) => one.artifacts)[Number(artifact)].zip);
      if (its === '/jobs') return json({ jobs: state.runs.find(({ id }) => id === Number(run)).jobs ?? [] });
      if (its) {
        const all = state.runs.flatMap((one) => one.artifacts.map((each) => ({ each, of: one.id })));
        return json({ artifacts: all.flatMap(({ each, of }, id) => (of === Number(run) ? [{ id, name: each.name }] : [])) });
      }
      if (run) return json(state.runs.find(({ id }) => id === Number(run)));
      if (file)
        return json({ workflow_runs: page(state.runs.filter((one) => one.path.split('@')[0].endsWith(`/${file}`)).toReversed()) });
      if (path === '/pulls') return json(page(state.pulls));
      if (path === '/issues/7/comments') return json(page(state.comments));
      if (path === '/issues/8/comments') return json([]);
      response.writeHead(404).end();
    });
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  api = `http://127.0.0.1:${server.address().port}`;
});
after(() => {
  server.close();
  rmSync(work, { recursive: true, force: true });
});
beforeEach(() => {
  written.length = 0;
  state = { runs: [], comments: [], pulls: [{ number: 7, head: { sha: HEAD } }] };
});
let count = 0;
const zip = (what) => {
  count += 1;
  const at = join(work, `${count}`);
  mkdirSync(at);
  writeFileSync(join(at, 'verdict.json'), typeof what === 'string' ? what : JSON.stringify(what));
  execFileSync('zip', ['-qj', join(at, 'v.zip'), join(at, 'verdict.json')]);
  return readFileSync(join(at, 'v.zip'));
};
/** A later run than all before it, with what it left. */
const ran = (run, artifacts) => {
  const id = state.runs.length + 1;
  const created_at = new Date(Date.now() - 1e6 + id * 1000).toISOString();
  const its = Object.entries(artifacts).map(([name, what]) => ({ name, zip: zip(what) }));
  const no = Object.values(artifacts).some((what) => what.stops?.length);
  state.runs.push({ status: 'completed', conclusion: no ? 'failure' : 'success', ...run, id, created_at, artifacts: its });
  return id;
};
const go = async (run = state.runs.length, closed) => {
  written.length = 0;
  const of = (token) => github({ api, repository: 'acme/plugins', token });
  return post({ read: of('read'), write: of('write'), app: 'klang-gate', run, closed, tool: process.env.KLANG_FEED });
};
const comment = () => written.at(-1)?.[2].body ?? '';

test('the gate’s word is a check on the proposed commit, and one comment', async () => {
  ran(GATE, { 'verdict-7': verdict() });
  assert.strictEqual(await go(), '#7 passes');
  assert.deepStrictEqual(written.map(([method, path]) => `${method} ${path}`), ['POST /check-runs', 'POST /issues/7/comments']);
  assert.deepStrictEqual([written[0][2].head_sha, written[0][2].conclusion], [HEAD, 'success']);
  assert.match(comment(), /nothing stops it[\s\S]*Nobody has tried it on Apple silicon or Intel/);
  // Looked at again: the same comment.
  const all = Array.from({ length: 100 }, () => ({ id: 4, user: { login: 'mallory' }, body: comment() }));
  state.comments = [...all, { id: 5, user: { login: 'klang-gate[bot]' }, body: '<!-- klang: the gate -->\nold' }];
  await go();
  assert.strictEqual(written[1][1], '/issues/comments/5');
});

test('a Mac speaks against a proposal, and never for it', async () => {
  ran(GATE, { 'verdict-7': verdict() });
  ran(MAC, {
    'verdict-7-contents': verdict({ levels: [1, 4] }),
    'verdict-7-ARM64': verdict({ levels: [1, 4, 5], tried: ['arm64'] }),
    'verdict-7-X64': verdict({ levels: [1, 4, 5], tried: ['x86_64'], stops: ['works.loads stops: it crashed'] }),
  });
  assert.strictEqual(await go(), '#7 is stopped');
  assert.match(comment(), /it crashed/);
  // Whichever run ends last.
  assert.strictEqual(await go(1), '#7 is stopped');
  // The same proposal, brought up to main: what was said of it stands.
  const NEW = 'd'.repeat(40);
  state.pulls = [{ number: 7, head: { sha: NEW } }];
  ran({ ...GATE, display_title: `Gate: ${NEW}` }, { 'verdict-7': verdict({ head: NEW }) });
  assert.strictEqual(await go(), '#7 is stopped');
  // Mended: what was said was of something else.
  ran({ ...GATE, display_title: `Gate: ${NEW}` }, { 'verdict-7': verdict({ head: NEW, proposes: '2'.repeat(64) }) });
  assert.strictEqual(await go(), '#7 passes');

  state.runs = [];
  state.pulls = [{ number: 7, head: { sha: HEAD } }];
  ran(GATE, { 'verdict-7': verdict({ stops: ['form.schema stops'] }) });
  ran(MAC, { 'verdict-7-ARM64': verdict({ tried: ['arm64'] }) });
  assert.strictEqual(await go(), '#7 is stopped');
});

test('a check is one proposal’s, however many propose the same commit', async () => {
  state.pulls = [{ number: 7, head: { sha: HEAD } }, { number: 8, head: { sha: HEAD } }];
  ran(GATE, { 'verdict-7': verdict() });
  ran(MAC, { 'verdict-7-X64': verdict({ stops: ['works.loads stops'] }) });
  // Mallory's, or the same person's who would have the first one forgotten.
  ran(GATE, { 'verdict-8': verdict({ stops: ['mallory is none of them'] }) });
  assert.strictEqual(await go(), '#7 is stopped; #8 is #7 again');
  assert.strictEqual(written.filter(([, path]) => path === '/check-runs').length, 1);
  assert.match(comment(), /mallory is none of them[\s\S]*proposed in #7 too/);
});

test('nobody stops what is another’s by proposing it, nor keeps what another’s left', async () => {
  // Mallory has had one open for long, and pushes what Alice proposes.
  state.pulls = [{ number: 7, head: { sha: HEAD } }, { number: 8, head: { sha: HEAD } }];
  ran(GATE, { 'verdict-8': verdict() });
  ran(GATE, { 'verdict-7': verdict({ author: 'mallory', stops: ['mallory is none of them'] }) });
  assert.strictEqual(await go(), '#8 passes; #7 is #8 again');
  assert.strictEqual(written[0][2].conclusion, 'success');
  // Alice closes hers: what is left is Mallory's.
  state.pulls = [{ number: 7, head: { sha: HEAD } }];
  assert.strictEqual(await go(0, HEAD), '#7 is stopped');
  assert.strictEqual(written[0][2].conclusion, 'failure');
  state.pulls = [];
  assert.match(await go(0, HEAD), /nothing that is proposed now/);
});

test('each hears what is theirs to mend, where one commit is proposed twice', async () => {
  state.pulls = [{ number: 7, head: { sha: HEAD } }, { number: 8, head: { sha: HEAD } }];
  ran(GATE, { 'verdict-7': verdict({ stops: ['mallory is none of them'] }) });
  ran(GATE, { 'verdict-8': verdict({ stops: ['it isn’t signed off'] }) });
  assert.strictEqual(await go(), '#7 is stopped; #8 is #7 again');
  const [, , its] = written.find(([, path]) => path === '/issues/8/comments');
  assert.match(its.body, /isn’t signed off/);
  assert.doesNotMatch(its.body, /mallory/);
});

test('a Mac’s no is of what was proposed, by whatever number and commit it is proposed then', async () => {
  const AGAIN = 'd'.repeat(40);
  ran(GATE, { 'verdict-7': verdict() });
  // Closed while the Mac was at it, and the same commit sent again.
  state.pulls = [{ number: 8, head: { sha: HEAD } }];
  ran(GATE, { 'verdict-8': verdict() });
  assert.strictEqual(await go(), '#8 passes');
  const crashed = verdict({ stops: ['works.loads stops: it crashed'] });
  const no = ran(MAC, { 'verdict-7-X64': crashed });
  assert.strictEqual(await go(), '#8 is stopped');
  // Or another commit that says the same.
  state.pulls = [{ number: 8, head: { sha: AGAIN } }];
  const gate = ran({ ...GATE, display_title: `Gate: ${AGAIN}` }, { 'verdict-8': verdict({ head: AGAIN }) });
  assert.strictEqual(await go(no), '#8 is stopped');
  assert.strictEqual(await go(gate), '#8 is stopped');
  assert.match(comment(), /it crashed/);
  // While the first is open still, and has become something else.
  const ELSE = 'e'.repeat(40);
  state.pulls = [{ number: 7, head: { sha: ELSE } }, { number: 8, head: { sha: AGAIN } }];
  ran({ ...GATE, display_title: `Gate: ${ELSE}` }, { 'verdict-7': verdict({ head: ELSE, proposes: '4'.repeat(64) }) });
  assert.strictEqual(await go(no), '#7 passes; #8 is stopped');
  state.pulls = [{ number: 8, head: { sha: AGAIN } }];
  // What only looks alike is another.
  ran({ ...GATE, display_title: `Gate: ${AGAIN}` }, { 'verdict-8': verdict({ head: AGAIN, proposes: '3'.repeat(64) }) });
  assert.strictEqual(await go(), '#8 passes');
});

test('a Mac that couldn’t look undoes no word before it', async () => {
  ran(GATE, { 'verdict-7': verdict() });
  ran(MAC, { 'verdict-7-contents': verdict({ levels: [1, 4] }), 'verdict-7-X64': verdict({ stops: ['works.loads stops: it crashed'] }) });
  // Its file is gone for an hour.
  const none = verdict({ levels: [1, 2], unasked: ['level 4 could not be run: its file can’t be had'] });
  ran(MAC, { 'verdict-7-contents': none, 'verdict-7-ARM64': none, 'verdict-7-X64': none });
  assert.strictEqual(await go(), '#7 is stopped');
  assert.match(comment(), /it crashed[\s\S]*its file can’t be had/);
  ran(MAC, { 'verdict-7-X64': verdict({ levels: [1, 4, 5], tried: ['x86_64'] }) });
  assert.strictEqual(await go(), '#7 passes');
});

test('a Mac’s no lasts: over a try of something else, and over the days its words are kept', async () => {
  const B = 'd'.repeat(40);
  const at = (sha) => { state.pulls = [{ number: 7, head: { sha } }]; };
  const other = { head: B, proposes: '2'.repeat(64) };
  ran(GATE, { 'verdict-7': verdict() });
  const no = ran(MAC, { 'verdict-7-X64': verdict({ stops: ['works.loads stops: it crashed'] }) });
  at(B);
  ran({ ...GATE, display_title: `Gate: ${B}` }, { 'verdict-7': verdict(other) });
  ran({ ...MAC, display_title: `On a Mac: #7 at ${B}` }, { 'verdict-7-X64': verdict({ ...other, tried: ['x86_64'] }) });
  assert.strictEqual(await go(), '#7 passes');
  // The one that failed again.
  at(HEAD);
  assert.strictEqual(await go(1), '#7 is stopped');
  assert.match(comment(), /it crashed/);
  // Proposed anew, under another number.
  state.pulls = [{ number: 8, head: { sha: HEAD } }];
  ran(GATE, { 'verdict-8': verdict() });
  assert.strictEqual(await go(), '#8 is stopped');

  // Its words are gone after some weeks, and that it ended badly isn't. Nor did one that never began.
  const job = (name, conclusion) => ({ name, status: 'completed', conclusion });
  Object.assign(state.runs[no - 1], { artifacts: [], jobs: [job('contents', 'success'), job('X64', 'failure')] });
  assert.strictEqual(await go(), '#8 is stopped');
  assert.match(comment(), /can’t be read/);
  state.runs[no - 1].jobs = [job('find', 'failure'), job('contents', 'skipped')];
  assert.strictEqual(await go(), '#8 passes');
  // One that is trying now has said nothing yet.
  state.runs[no - 1].jobs = [{ name: 'X64', status: 'in_progress', conclusion: null }];
  assert.strictEqual(await go(), '#8 passes');
  // And the gate's: nothing stays right that nobody can read.
  state.runs = [];
  ran(MAC, { 'verdict-7-X64': verdict({ stops: ['works.loads stops'] }) });
  at(HEAD);
  assert.strictEqual(await go(), '#7 is stopped');
  assert.match(comment(), /Close this pull request and open it again/);
});

test('what a stranger’s run calls a verdict is none, however many there are', async () => {
  ran(GATE, { 'verdict-7': verdict({ stops: ['form.schema stops'] }) });
  for (const run of [
    { ...GATE, path: '.github/workflows/checks.yml', event: 'pull_request' },
    { ...GATE, head_repository: { id: 2 } },
    { ...GATE, head_branch: 'gate' },
    { ...GATE, event: 'push' },
  ]) {
    ran(run, { 'verdict-7': verdict() });
    assert.strictEqual(await go(), 'it is no run of ours');
  }
  for (let each = 0; each < 150; each += 1) state.runs.push({ ...GATE, head_repository: { id: 2 }, id: 1000 + each, created_at: '2099', artifacts: [] });
  assert.strictEqual(await go(1), '#7 is stopped');
  // One that is about another proposal, whatever it calls what it left.
  state.runs = [];
  ran(GATE, { 'verdict-7': verdict() });
  ran(MAC, { 'verdict-7-contents': verdict({ stops: ['bundle.unsafe stops'] }) });
  ran({ ...MAC, display_title: `On a Mac: #8 at ${HEAD}` }, { 'verdict-7-contents': verdict() });
  assert.strictEqual(await go(1), '#7 is stopped');
});

test('a verdict on another commit, or none that can be read, passes nothing', async () => {
  ran(GATE, { 'verdict-7': verdict({ head: OLD }) });
  assert.strictEqual(await go(), '#7 is stopped');
  ran(GATE, { 'verdict-7': '{ no' });
  assert.strictEqual(await go(), '#7 is stopped');
  assert.match(comment(), /it never answered/);
  state.pulls = [];
  assert.match(await go(), /nothing that is proposed now/);
  state.pulls = [{ number: 7, head: { sha: HEAD } }];
  for (const wrong of [{ format: 'other/1' }, { id: 'acme/other' }, { proposes: '9'.repeat(64) }]) {
    state.runs = [];
    ran(GATE, { 'verdict-7': verdict() });
    ran(MAC, { 'verdict-7-X64': verdict(wrong) });
    assert.strictEqual(await go(), '#7 is stopped');
    assert.match(comment(), /can’t be read, or is about something else/);
  }
});
