// The job that writes, against a GitHub that answers as its documents say, and the tool itself.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, beforeEach, test } from 'node:test';
import { github, isOurs, post } from './post.mjs';

const work = mkdtempSync(join(tmpdir(), 'post-'));
const [HEAD, BASE] = ['a'.repeat(40), 'b'.repeat(40)];
const verdict = (more = {}) => ({
  ...{ format: 'klang-verdict/1', tool: { name: 'klang-feed', version: '0' }, at: '2027-01-01T00:00:00Z' },
  ...{ base: BASE, head: HEAD, author: 'acme-dev', id: 'acme/gate', revision: 1, needs: 'reviewer' },
  ...{ review: { full: true, why: ['a new plugin'] }, levels: [1, 2, 3, 6] },
  ...{ stops: [], warns: [], unasked: [], notes: [], changes: [], ...more },
});
const GATE = { path: '.github/workflows/gate.yml', event: 'workflow_run' };
const MAC = {
  ...{ path: '.github/workflows/on-a-mac.yml@refs/heads/main', event: 'workflow_dispatch' },
  display_title: 'On a Mac: #7',
};
const ours = { head_branch: 'main', head_repository: { id: 1 }, repository: { id: 1 } };

let server;
let api = '';
let state;
const written = [];
before(async () => {
  server = createServer((request, response) => {
    const url = new URL(request.url, 'http://x');
    const path = url.pathname.replace('/repos/acme/plugins', '');
    const json = (value) => response.end(JSON.stringify(value));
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
      const [, run] = /^\/actions\/runs\/(\d+)$/.exec(path) ?? [];
      if (path === '/actions/runs/1/artifacts') return json({ artifacts: state.artifacts });
      if (path === '/actions/artifacts')
        return json({ artifacts: state.artifacts.filter(({ name }) => name === url.searchParams.get('name')) });
      if (artifact) return response.end(state.artifacts.find(({ id }) => id === Number(artifact)).zip);
      if (run) return json({ ...ours, ...state.runs[run] });
      if (path === '/pulls/7') return json({ state: 'open', head: { sha: HEAD } });
      if (path === '/issues/7/comments') return json(state.comments);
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
  state = { artifacts: [], runs: { 1: GATE }, comments: [] };
});
let count = 0;
const zip = (what) => {
  count += 1;
  const at = join(work, `${count}`);
  execFileSync('mkdir', [at]);
  writeFileSync(join(at, 'verdict.json'), typeof what === 'string' ? what : JSON.stringify(what));
  execFileSync('zip', ['-qj', join(at, 'v.zip'), join(at, 'verdict.json')]);
  return readFileSync(join(at, 'v.zip'));
};
const add = (kind, run, what, number = 7) =>
  state.artifacts.push({
    ...{ id: state.artifacts.length + 1, name: `verdict-${number}-${kind}`, expired: false },
    ...{ created_at: `2027-01-01T00:00:${String(state.artifacts.length).padStart(2, '0')}Z` },
    ...{ workflow_run: { id: run }, zip: zip(what) },
  });
const go = () => {
  const of = (token) => github({ api, repository: 'acme/plugins', token });
  return post({ read: of('read'), write: of('write'), app: 'klang-gate', run: 1, tool: process.env.KLANG_FEED });
};
const said = () => ({
  conclusion: written.find(([, path]) => path === '/check-runs')?.[2].conclusion,
  text: written.at(-1)?.[2].body ?? '',
});

test('the gate’s word is a check on the proposed commit, and one comment', async () => {
  add('gate', 1, verdict());
  assert.strictEqual(await go(), 'it passes');
  assert.deepStrictEqual(written.map(([method, path]) => `${method} ${path}`), ['POST /check-runs', 'POST /issues/7/comments']);
  assert.strictEqual(written[0][2].head_sha, HEAD);
  assert.match(said().text, /nothing stops it/);
  // Mended and looked at again: the same comment.
  written.length = 0;
  state.comments = [
    { id: 4, user: { login: 'mallory' }, body: said().text },
    { id: 5, user: { login: 'klang-gate[bot]' }, body: '<!-- klang: the gate -->\nold' },
  ];
  await go();
  assert.strictEqual(written[1][1], '/issues/comments/5');
});

test('a Mac speaks against a proposal, and never for it', async () => {
  state.runs[2] = MAC;
  add('gate', 1, verdict());
  add('contents', 2, verdict({ stops: ['bundle.signature stops: another team'], levels: [1, 4] }));
  assert.strictEqual(await go(), 'it is stopped');
  assert.deepStrictEqual(said().conclusion, 'failure');
  assert.match(said().text, /another team/);
  written.length = 0;
  state.artifacts = [];
  add('gate', 1, verdict({ stops: ['form.schema stops'] }));
  add('X64', 2, verdict({ levels: [1, 4, 5] }));
  assert.strictEqual(await go(), 'it is stopped');
});

test('what a stranger’s run calls a verdict is none', async () => {
  add('gate', 1, verdict({ stops: ['form.schema stops'] }));
  // Newer, and well named: by the proposal's own workflow, by a fork with a branch called main, about another proposal.
  for (const [index, run] of [
    { path: '.github/workflows/checks.yml', event: 'pull_request' },
    { ...GATE, head_repository: { id: 2 } },
    { ...GATE, head_branch: 'gate' },
    { ...GATE, event: 'push' },
  ].entries()) {
    state.runs[index + 10] = run;
    add('gate', index + 10, verdict());
  }
  assert.strictEqual(await go(), 'it is stopped');
  written.length = 0;
  state.artifacts = [];
  state.runs[2] = MAC;
  state.runs[3] = { ...MAC, display_title: 'On a Mac: #8' };
  add('gate', 1, verdict());
  add('contents', 2, verdict({ stops: ['bundle.unsafe stops'] }));
  add('contents', 3, verdict());
  assert.strictEqual(await go(), 'it is stopped');
  assert.ok(!isOurs({ ...ours, ...MAC, display_title: undefined }, 'ARM64', 7));
});

test('a verdict on another commit, or none that can be read, passes nothing', async () => {
  add('gate', 1, verdict({ head: 'c'.repeat(40) }));
  assert.match(await go(), /has not looked at it as it is now/);
  assert.deepStrictEqual(written, []);
  state.artifacts = [];
  state.runs[2] = MAC;
  add('gate', 1, verdict());
  add('X64', 2, { ...verdict(), format: 'other/1' });
  assert.strictEqual(await go(), 'it is stopped');
  assert.match(said().text, /can’t be read/);
  written.length = 0;
  state.artifacts = [];
  add('gate', 1, '{ no');
  assert.match(await go(), /has not looked/);
});
