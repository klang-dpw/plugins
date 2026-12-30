// What the morning's look has measured, with a server in GitHub's place that has a few runs and counts what is begun.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { after, test } from 'node:test';

const work = mkdtempSync(join(tmpdir(), 'look-'));
after(() => rmSync(work, { recursive: true, force: true }));
const ago = (days) => new Date(Date.now() - days * 864e5).toISOString();
let runs = 0;
/** `began` is how many steps it came to: none, where GitHub had no Mac for it. */
const run = (id, conclusion, days, began = 1) => ({ id: (runs += 1), began, display_title: `Bot measures: ${id}`, status: conclusion ? 'completed' : 'queued', conclusion, created_at: ago(days) });

async function look({ out, runs }) {
  const begun = [];
  const failed = new Set();
  let most = 0;
  const server = createServer((request, response) => {
    const { pathname } = new URL(request.url, 'http://here');
    const answer = (status, body) => response.writeHead(status, { 'content-type': 'application/json' }).end(body && JSON.stringify(body));
    const [, name] = /^\/repos\/acme\/([^/]+)\/releases\/tags\/v2$/.exec(pathname) ?? [];
    // Every address fails once.
    if (!failed.has(pathname)) return failed.add(pathname) && answer(502, {});
    const [, id] = /\/actions\/runs\/(\d+)\/jobs$/.exec(pathname) ?? [];
    if (id) return answer(200, { jobs: [{ steps: Array(runs.find((one) => one.id === Number(id)).began).fill({}) }] });
    if (name) return name in out ? answer(200, { published_at: ago(name === 'remade' ? 900 : out[name]), assets: [{ updated_at: ago(out[name]) }] }) : answer(404, {});
    if (pathname.endsWith('/dispatches')) {
      let body = '';
      request.on('data', (part) => (body += part));
      return request.on('end', () => {
        const { inputs } = JSON.parse(body);
        begun.push(inputs.id);
        runs.unshift(run(inputs.id, null, 0));
        most = Math.max(most, runs.filter(({ status }) => status !== 'completed').length);
        answer(204);
      });
    }
    answer(200, { workflow_runs: runs });
    // Each time somebody looks, the one that waits longest has ended.
    const going = runs.findLast(({ status }) => status !== 'completed');
    if (begun.length && going) Object.assign(going, { status: 'completed', conclusion: 'success' });
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  const ids = ['new', 'known', 'fresh', 'again', 'dropped', 'cannot', 'remade', 'gone', 'p1', 'p2', 'p3', 'p4'];
  for (const id of ids)
    for (const [revision, repository] of [[2, 'old'], [10, id]]) {
      const at = join(work, 'publishers/klang', id, String(revision));
      mkdirSync(at, { recursive: true });
      writeFileSync(join(at, 'manifest.json'), JSON.stringify({ updates: { repository: `https://github.com/acme/${repository}`, rolling: id === 'remade' } }));
    }
  writeFileSync(join(work, 'newer.txt'), ids.map((id) => `klang/${id} v2\n`).join(''));
  const env = { ...process.env, GITHUB_API_URL: `http://127.0.0.1:${server.address().port}`, GITHUB_REPOSITORY: 'acme/plugins', GITHUB_TOKEN: 'x', PAUSE: '3' };
  const child = spawn(process.execPath, [resolve(import.meta.dirname, 'look.mjs'), 'newer.txt'], { cwd: work, env });
  let said = '';
  for (const from of [child.stdout, child.stderr]) from.on('data', (part) => (said += part));
  const status = await new Promise((done) => child.on('close', done));
  server.close();
  return { begun, said, status, most };
}

test('each release that has rested is measured once, and never more than four at a time', async () => {
  const out = { new: 3, known: 3, fresh: 1, again: 3, dropped: 5, cannot: 5, remade: 1, p1: 9, p2: 9, p3: 9, p4: 9 };
  // One was measured after it came out, one before that, one can't be, and for one there was no Mac.
  const runs = [run('klang/known', 'success', 1), run('klang/again', 'success', 4), run('klang/cannot', 'failure', 1), run('klang/dropped', 'failure', 1, 0)];
  const { begun, said, status, most } = await look({ out, runs });
  assert.strictEqual(status, 0, said);
  assert.deepStrictEqual(begun, ['klang/new', 'klang/again', 'klang/dropped', 'klang/p1', 'klang/p2', 'klang/p3', 'klang/p4']);
  assert.ok(most <= 4, `${most} at once`);
  assert.match(said, /klang\/fresh has v2, and rests/);
  assert.match(said, /klang\/remade has v2, and rests/);
  assert.match(said, /klang\/cannot has v2, and is measured/);
  assert.match(said, /klang\/gone was left for tomorrow/);
});
