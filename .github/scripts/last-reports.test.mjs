// Which reports are taken for the last ones: only main's own, and never an older one in place of one that can't be had.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { after, test } from 'node:test';

const work = mkdtempSync(join(tmpdir(), 'last-reports-'));
after(() => rmSync(work, { recursive: true, force: true }));
// GitHub's answers, asked for by the script's own questions.
writeFileSync(
  join(work, 'gh'),
  `#!${process.execPath}
const { execFileSync } = require('node:child_process');
const { readFileSync, writeFileSync } = require('node:fs');
const [what, path, ...rest] = process.argv.slice(2);
const github = JSON.parse(readFileSync('${work}/github.json', 'utf8'));
if (what === 'run') {
  const id = Number(rest[0]);
  if (github.fails === id) process.exit(1);
  writeFileSync(rest[rest.indexOf('--dir') + 1] + '/got', String(id));
} else {
  const run = /runs\\/(\\d+)\\/artifacts/.exec(path);
  if (github.down) process.exit(1);
  // As many as it was asked for, after what it was asked by.
  const asked = new URL(path, 'https://api.github.com').searchParams;
  const runs = github.runs.filter(({ event }) => event === (asked.get('event') ?? event)).slice(0, Number(asked.get('per_page')));
  const says = run ? { artifacts: github.artifacts[run[1]] ?? [] } : { workflow_runs: runs };
  process.stdout.write(execFileSync('jq', ['-r', rest[rest.indexOf('--jq') + 1]], { input: JSON.stringify(says) }));
}
`,
);
chmodSync(join(work, 'gh'), 0o755);
const run = (id, more = {}) => ({
  ...{ id, event: 'schedule', head_branch: 'main', created_at: '2027-01-10T03:23:00Z' },
  ...{ repository: { id: 1 }, head_repository: { id: 1 }, ...more },
});
const reports = (expired = false) => [{ name: 'reports', expired }];
let count = 0;
function last(github) {
  const into = join(work, `into-${(count += 1)}`);
  writeFileSync(join(work, 'github.json'), JSON.stringify({ runs: [], artifacts: {}, ...github }));
  const { status } = spawnSync('bash', [join(import.meta.dirname, 'last-reports.sh'), into], {
    env: { ...process.env, GITHUB_REPOSITORY: 'acme/plugins', PATH: [work, process.env.PATH].join(delimiter) },
  });
  const got = join(into, 'got');
  return { status, got: existsSync(got) ? Number(readFileSync(got, 'utf8')) : null };
}

test('the newest of main’s own runs that wrote any', () => {
  assert.deepStrictEqual(last({}), { status: 0, got: null });
  const runs = [run(9), run(8), run(7, { event: 'workflow_dispatch', created_at: '2027-01-09T12:00:00Z' }), run(6, { created_at: '2027-01-09T03:23:00Z' })];
  const artifacts = { 8: reports(true), 7: reports(), 6: reports() };
  assert.deepStrictEqual(last({ runs, artifacts }), { status: 0, got: 7 });
});

test('no stranger’s, whatever they call their branch and whatever started it', () => {
  const theirs = { head_repository: { id: 2 } };
  const runs = [run(9, { ...theirs, event: 'pull_request_review' }), run(8, theirs), run(7, { event: 'pull_request' }), run(6)];
  const artifacts = { 9: reports(), 8: reports(), 7: reports(), 6: reports() };
  assert.deepStrictEqual(last({ runs, artifacts }), { status: 0, got: 6 });
  // Nor do a hundred of them hide ours.
  const crowd = Array.from({ length: 100 }, (_, index) => run(100 + index, { ...theirs, event: 'pull_request_review' }));
  assert.deepStrictEqual(last({ runs: [...crowd, run(6)], artifacts }), { status: 0, got: 6 });
});

test('one that can’t be had is told, and no older one is taken for it', () => {
  const github = { runs: [run(9), run(8)], artifacts: { 9: reports(), 8: reports() } };
  assert.deepStrictEqual(last({ ...github, fails: 9 }), { status: 1, got: null });
  assert.deepStrictEqual(last({ ...github, down: true }), { status: 1, got: null });
});
