// What a day's validation tells of itself, and that an issue says a thing once and another thing too. The tool and GitHub
// are programs that say what they would.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { after, test } from 'node:test';

const work = mkdtempSync(join(tmpdir(), 'validate-'));
after(() => rmSync(work, { recursive: true, force: true }));
const program = (name, text) => {
  writeFileSync(join(work, name), text);
  chmodSync(join(work, name), 0o755);
};
const run = (script, args, more = {}) => {
  const env = { ...process.env, PATH: [work, process.env.PATH].join(delimiter), GITHUB_REPOSITORY: 'acme/plugins', ...more };
  return spawnSync('bash', [join(import.meta.dirname, script), ...args], { env, encoding: 'utf8' });
};
const report = (name, outcome, at) => JSON.stringify({ package: name, at, checks: [{ outcome: 'passes' }, { outcome }] });

test('a run that wrote its reports is right, whatever they say, and names what is stopped', () => {
  const reports = join(work, 'reports');
  mkdirSync(join(reports, 'acme'), { recursive: true });
  // One of a revision that nobody looks at any more.
  writeFileSync(join(reports, 'acme/old.json'), report('acme/old', 'stops', '2026-01-01T00:00:00Z'));
  const day = (name, script) => {
    const output = join(work, name);
    program('klang-feed', `#!/bin/bash\n${script}\n`);
    const { status } = run('validate.sh', [reports], { GITHUB_OUTPUT: output });
    return { status, said: existsSync(output) ? readFileSync(output, 'utf8') : '' };
  };
  const now = '$(date -u +%Y-%m-%dT%H:%M:%SZ)';
  const write = (name, outcome) => `echo "${report(name, outcome, 'NOW').replaceAll('"', '\\"').replace('NOW', now)}" > ${reports}/acme/${name.slice(5)}.json`;
  assert.deepStrictEqual(day('none', 'exit 1'), { status: 1, said: '' });
  assert.deepStrictEqual(day('warns', `${write('acme/gate', 'warns')}; exit 1`), { status: 0, said: 'stops=\n' });
  assert.deepStrictEqual(day('stops', `${write('acme/gate', 'stops')}; ${write('acme/echo', 'stops')}; exit 1`), { status: 0, said: 'stops=acme/echo, acme/gate\n' });
});

test('a run that nobody answered any more is told, but for one bad day', () => {
  const reports = join(work, 'asked-for');
  mkdirSync(reports);
  const day = (outcome, hours) => {
    const at = (ago) => new Date(Date.now() + 5000 - ago * 3_600_000).toISOString().replace(/\.\d+/, '');
    const said = { package: 'acme/gate', at: at(0), checks: [{ check: 'file.gone', outcome, at: at(hours) }] };
    writeFileSync(join(work, 'next.json'), JSON.stringify(said));
    program('klang-feed', `#!/bin/bash\ncp ${work}/next.json ${reports}/1.json; exit 2\n`);
    return run('validate.sh', [reports], { GITHUB_OUTPUT: join(work, 'output') }).status;
  };
  assert.strictEqual(day('passes', 0), 0);
  assert.strictEqual(day('passes', 24), 0);
  assert.strictEqual(day('passes', 48), 1);
  assert.strictEqual(day('not-run', 0), 1);
});

test('an open issue hears a thing once, and another thing too', () => {
  const [said, asked] = ['said.md', 'asked'].map((name) => join(work, name));
  program(
    'gh',
    `#!/bin/bash
case "$2" in
  list) echo "$OPEN" ;;
  view) printf '%s\\r\\n' "$LAST" ;;
  *) echo "$2" >> ${asked} ;;
esac
`,
  );
  const tell = (more) => {
    rmSync(asked, { force: true });
    writeFileSync(said, 'What stops acme/gate\n');
    assert.strictEqual(run('tell.sh', ['A title', said, 'once'], more).status, 0);
    return existsSync(asked) ? readFileSync(asked, 'utf8').trim() : '';
  };
  assert.strictEqual(tell({ OPEN: '' }), 'create');
  assert.strictEqual(tell({ OPEN: '3', LAST: 'What stops acme/gate' }), '');
  assert.strictEqual(tell({ OPEN: '3', LAST: 'What stops acme/echo' }), 'comment');
});
