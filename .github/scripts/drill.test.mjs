// The drill of INCIDENTS.md goes as that says: what it calls is what the workflows call.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';

const TOOL = process.env.KLANG_FEED ?? 'klang-feed';

test('a drill pauses, withdraws for ever, and reaches nothing of the real one', () => {
  const top = mkdtempSync(join(tmpdir(), 'drill-'));
  const drill = join(top, 'drill');
  const repo = join(drill, 'repo');
  const env = { ...process.env, PATH: `${dirname(TOOL)}:${process.env.PATH}` };
  const run = (cwd, home, program, ...args) =>
    execFileSync(program, args, { cwd, encoding: 'utf8', env: { ...env, ...(home ? { HOME: home } : {}) } });
  const inIt = (program, ...args) => run(repo, join(drill, 'home'), program, ...args);
  const github = (...args) => inIt(join(drill, 'github'), ...args);
  const status = () => inIt('klang-feed', 'status', '--at', '../site');
  const send = (branch) => {
    inIt('git', 'switch', '--quiet', '--create', branch);
    inIt('git', 'add', '--all');
    inIt('git', 'commit', '--quiet', '--signoff', '--message', branch);
    github('propose', branch);
    const said = github('merge', branch);
    inIt('git', 'switch', '--quiet', 'main');
    inIt('git', 'pull', '--quiet');
    return said;
  };
  try {
    const here = join(import.meta.dirname, '../..');
    run(here, null, 'bash', join(import.meta.dirname, 'drill.sh'), drill);
    const [identity] = readdirSync(join(drill, 'home/.klang-feed'));
    assert.notEqual(identity, JSON.parse(readFileSync(join(here, 'feed/feed.json'), 'utf8')).identity);
    assert.deepEqual(inIt('git', 'remote', '-v').match(/https?:/g), null);

    const [is] = /klang\/\S+ \d+/.exec(status());
    const [id, revision] = is.split(' ');
    assert.match(github('publish', id, revision, 'We look into it.'), new RegExp(`^paused: ${is}: We look`, 'm'));
    assert.match(github('open'), new RegExp(`^pause/${is.replace(' ', '/')}/`));
    inIt('klang-feed', 'withdraw', id, revision, '--why', 'It does harm.');
    const said = send('withdraw');
    assert.match(said, new RegExp(`^withdrawn: ${is}: It does harm\\.`, 'm'));
    assert.doesNotMatch(said, /stays paused/);
    inIt('klang-feed', 'approve', '--unchecked', '--yes');
    send('approve');
    assert.match(status(), new RegExp(`^withdrawn for ever: ${is}: It does harm\\.`, 'm'));
  } finally {
    rmSync(top, { recursive: true, force: true });
  }
});
