// Publishing, with the tool itself and keys that are thrown away: a feed of one plugin, approved, and a repository here as
// the remote. Only `gh` is a program that writes down what it was asked.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { chmodSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join, resolve } from 'node:path';
import { after, before, test } from 'node:test';

const top = resolve(import.meta.dirname, '../..');
const work = mkdtempSync(join(tmpdir(), 'publish-'));
after(() => rmSync(work, { recursive: true, force: true }));
const git = (cwd, ...args) => execFileSync('git', ['-C', cwd, ...args], { encoding: 'utf8', stdio: 'pipe' }).trim();
const [HERE, REMOTE, HOME] = ['here', 'remote.git', 'home'].map((name) => join(work, name));
const TOOL = process.env.KLANG_FEED ?? 'klang-feed';
// The first there is, whichever that is today: any plugin may leave the list.
const NAME = readdirSync(join(top, 'publishers/klang'), { withFileTypes: true })
  .filter((each) => each.isDirectory())
  .map(({ name }) => name)
  .sort()[0];
const ID = `klang/${NAME}`;
const REPOSITORY = 'acme/plugins';
const env = {
  ...process.env,
  ...{ HOME, GH_TOKEN: 'x', GITHUB_REPOSITORY: REPOSITORY, APP: 'klang-gate', RUNNER_TEMP: work },
  ...{ PATH: [join(work, 'bin'), ...(process.env.KLANG_FEED ? [dirname(TOOL)] : []), process.env.PATH].join(delimiter) },
  ...{ GIT_CONFIG_COUNT: '1', GIT_CONFIG_KEY_0: `url.${REMOTE}.insteadOf` },
  GIT_CONFIG_VALUE_0: `https://x-access-token:x@github.com/${REPOSITORY}`,
};
const feed = (...args) => execFileSync(TOOL, args, { cwd: HERE, env, encoding: 'utf8', stdio: 'pipe' });
let count = 0;
/** One run of the job, in a clone of its own, as each has. */
const run = (script, more = {}, args = []) => {
  count += 1;
  const at = join(work, `run-${count}`);
  execFileSync('git', ['clone', '-q', HERE, at]);
  const { status, stdout, stderr } = spawnSync('bash', [join(top, `.github/scripts/${script}`), ...args], {
    ...{ cwd: at, encoding: 'utf8' },
    env: { ...env, GITHUB_OUTPUT: join(work, `out-${count}`), ...more },
  });
  return { status, said: `${stdout}${stderr}` };
};
const publish = (more = {}) => run('publish.sh', { KLANG_FEED_ONLINE_KEY: online, ...more }, [join(work, 'reports'), join(work, `served-${count}`)]);
const published = () => {
  const at = join(work, `look-${(count += 1)}`);
  execFileSync('git', ['clone', '-q', '--branch', 'published', REMOTE, at]);
  return spawnSync(TOOL, ['status', '--at', at], { cwd: HERE, env, encoding: 'utf8' }).stdout;
};
const commit = (words) => {
  git(HERE, 'add', '-A');
  git(HERE, 'commit', '-qm', words);
};
let online = '';
let since = '';
before(() => {
  execFileSync('git', ['clone', '-q', top, HERE]);
  // Its line is main, as on GitHub, whichever branch or commit is being tested: a clone takes the one it is made from.
  git(HERE, 'checkout', '-qB', 'main');
  git(HERE, 'update-ref', 'refs/remotes/origin/main', 'HEAD');
  git(HERE, 'symbolic-ref', 'refs/remotes/origin/HEAD', 'refs/remotes/origin/main');
  execFileSync('git', ['init', '-q', '--bare', REMOTE]);
  for (const name of ['bin', 'home', 'reports']) mkdirSync(join(work, name));
  writeFileSync(join(work, 'bin/gh'), `#!/bin/bash\nprintf '%s\\n' "$*" >> "${work}/asked"\n`);
  chmodSync(join(work, 'bin/gh'), 0o755);
  // Git tidies up behind a commit, and takes away what a clone made meanwhile is reading.
  for (const each of [HERE, REMOTE]) git(each, 'config', 'maintenance.auto', 'false');
  git(HERE, 'config', 'user.name', 'Owner');
  git(HERE, 'config', 'user.email', 'owner@example.org');
  for (const each of readdirSync(join(HERE, 'publishers/klang'), { withFileTypes: true }))
    if (each.isDirectory() && `klang/${each.name}` !== ID) rmSync(join(HERE, 'publishers/klang', each.name), { recursive: true });
  // Its first revision alone, and only described: nothing of anybody's is fetched for it.
  const its = join(HERE, 'publishers', ID);
  for (const each of readdirSync(its)) if (each !== '1') rmSync(join(its, each), { recursive: true });
  rmSync(join(its, '1/hosted.json'), { force: true });
  const described = JSON.parse(readFileSync(join(its, '1/manifest.json'), 'utf8'));
  described.install = [];
  described.contents.data = [];
  writeFileSync(join(its, '1/manifest.json'), `${JSON.stringify(described, null, 2)}\n`);
  // A feed of its own: what the real one signed and decided stays out of it.
  for (const each of ['root', 'approvals']) rmSync(join(HERE, 'feed', each), { recursive: true, force: true });
  const change = (name, more) => {
    const at = join(HERE, 'feed', name);
    writeFileSync(at, `${JSON.stringify({ ...JSON.parse(readFileSync(at, 'utf8')), ...more }, null, 2)}\n`);
  };
  change('feed.json', { identity: null, approved: null, repository: `https://github.com/${REPOSITORY}` });
  change('decisions.json', { paused: [], resumed: [], withdrawn: [], unfit: [], floors: {}, byItself: [], accepted: [] });
  feed('pages');
  commit('One plugin');
});

test('nothing is published before somebody approved it', () => {
  const { status, said } = publish();
  assert.strictEqual(status, 0, said);
  assert.match(said, /Nobody has approved this feed yet/);
  assert.strictEqual(git(REMOTE, 'branch', '--list'), '');
});

test('what is approved goes out, again every day, and a pause at once', () => {
  feed('init', '--name', 'Rehearsal', '--no-passphrase');
  commit('A feed');
  // What isn't merged becomes another commit when it is, and nobody could publish such an approval.
  assert.throws(() => feed('approve', '--unchecked', '--yes'), /isn’t merged yet/);
  git(HERE, 'update-ref', 'refs/remotes/origin/main', 'HEAD');
  feed('approve', '--unchecked', '--yes');
  commit('Approval 1');
  const [identity] = readdirSync(join(HOME, '.klang-feed')).filter((name) => /^[0-9a-f]+$/.test(name));
  online = readFileSync(join(HOME, '.klang-feed', identity, 'online.pem'), 'utf8');
  // From here on nothing but the online key is there, as on the machine that publishes.
  rmSync(join(HOME, '.klang-feed'), { recursive: true });

  const first = publish();
  assert.strictEqual(first.status, 0, first.said);
  assert.match(published(), new RegExp(`approval 1: 1 package[\\s\\S]*${ID} 1`));
  // Where its large files lie is handed on, and nobody is asked for none.
  assert.strictEqual(publish({ FILES_RELEASE: 'acme/hosted@files' }).status, 0);
  assert.notStrictEqual(publish({ FILES_RELEASE: 'no release' }).status, 0);
  // Added to, and never written over.
  assert.strictEqual(git(REMOTE, 'rev-list', '--count', 'published'), '2');

  const paused = publish({ ID, REVISION: '1', WHY: 'We are looking into it.' });
  assert.strictEqual(paused.status, 0, paused.said);
  assert.match(published(), /paused: .*We are looking into it/);
  [, since = ''] = /^since=(.+)$/m.exec(readFileSync(join(work, `out-${count - 1}`), 'utf8')) ?? [];
  assert.match(since, /Z$/);
  // It goes on with it before anybody wrote it down.
  assert.match(publish().said, /stays paused, as somebody published/);
  assert.match(published(), /paused: /);

  const wrong = publish({ ID: 'klang/none', REVISION: '1', WHY: 'x' });
  assert.notStrictEqual(wrong.status, 0);
  assert.match(wrong.said, /has no klang\/none/);
  for (const half of [{ REVISION: '1', WHY: 'x' }, { ID }, { ID, REVISION: '1' }]) {
    const { status, said } = publish(half);
    assert.strictEqual(status, 1);
    assert.match(said, /Nothing is paused: it takes/);
  }
  assert.notStrictEqual(publish({ KLANG_FEED_ONLINE_KEY: '' }).status, 0);
  assert.strictEqual(git(REMOTE, 'rev-list', '--count', 'published'), '4');
});

test('a pause that is out becomes a pull request that changes nothing else', () => {
  const { status, said } = run('record.sh', { ID, REVISION: '1', WHY: 'We are looking into it. `$(id)`', SINCE: since });
  assert.strictEqual(status, 0, said);
  const [branch] = git(REMOTE, 'branch', '--list', 'pause/*', '--format=%(refname:short)').split('\n');
  assert.strictEqual(git(REMOTE, 'show', '--name-only', '--format=', branch), 'feed/decisions.json');
  assert.match(git(REMOTE, 'show', `${branch}:feed/decisions.json`), /\$\(id\)/);
  assert.match(readFileSync(join(work, 'asked'), 'utf8'), /pr create .*--title Pause klang\/\S+ 1/);
});

test('whoever watches it hears what is wrong, and nothing where nothing is', () => {
  const [clone, served] = ['watched', 'read'].map((name) => join(work, name));
  execFileSync('git', ['clone', '-q', HERE, clone]);
  execFileSync('git', ['clone', '-q', '--branch', 'published', REMOTE, served]);
  assert.deepStrictEqual(run('watch.sh', { FILES_RELEASE: 'acme/hosted@files' }, [clone, served]), { status: 0, said: '' });
  // What was decided and isn’t out yet is no fault of it.
  writeFileSync(join(HERE, 'feed/decisions.json'), git(REMOTE, 'show', `${git(REMOTE, 'branch', '--list', 'pause/*', '--format=%(refname:short)')}:feed/decisions.json`));
  commit('Pause it');
  assert.strictEqual(run('watch.sh', {}, [clone, served]).status, 0);
  const { status, said } = run('watch.sh', {}, [clone, served, join(work, 'nowhere')]);
  assert.strictEqual(status, 1);
  assert.match(said, /nowhere:/);
});

test('a branch that lost its feed is begun by nobody, and one that was put back is told', () => {
  const at = join(work, 'emptied');
  execFileSync('git', ['clone', '-q', '--branch', 'published', REMOTE, at]);
  const who = ['-c', 'user.name=x', '-c', 'user.email=x@example.org'];
  // From before it was paused, by whoever may write there: that takes no key.
  const first = git(at, 'rev-list', '--max-parents=0', 'HEAD');
  git(at, 'checkout', '-q', first, '--', 'metadata/timestamp.json');
  git(at, ...who, 'commit', '-qm', 'Back');
  git(at, 'push', '-q', 'origin', 'published');
  const back = publish();
  assert.strictEqual(back.status, 0, back.said);
  assert.match(back.said, /goes on from the last/);
  assert.match(readFileSync(join(work, `out-${count}`), 'utf8'), /changed=true/);
  assert.match(published(), /paused: /);
  git(at, 'pull', '-q');

  // All of it as it was before the pause, and that isn't in the repository: only the history knows of it still.
  const decisions = readFileSync(join(HERE, 'feed/decisions.json'));
  writeFileSync(join(HERE, 'feed/decisions.json'), git(HERE, 'show', 'HEAD~1:feed/decisions.json'));
  commit('A copy that never knew');
  git(at, 'rm', '-rq', '.');
  git(at, 'checkout', '-q', first, '--', '.');
  git(at, ...who, 'commit', '-qm', 'As it was');
  git(at, 'push', '-q', 'origin', 'published');
  const whole = publish();
  assert.strictEqual(whole.status, 0, whole.said);
  assert.match(whole.said, /stays paused, as somebody published/);
  assert.match(readFileSync(join(work, `out-${count}`), 'utf8'), /changed=true/);
  assert.match(published(), /paused: /);
  // It is told once, and the last word overwritten is taken for none.
  assert.strictEqual(publish().status, 0);
  assert.doesNotMatch(readFileSync(join(work, `out-${count}`), 'utf8'), /changed/);
  git(at, 'pull', '-q');
  const last = readdirSync(join(at, 'metadata')).filter((name) => name.endsWith('.status.json')).sort().at(-1);
  writeFileSync(join(at, 'metadata', last), '{}');
  git(at, ...who, 'commit', '-qam', 'Nothing');
  git(at, 'push', '-q', 'origin', 'published');
  assert.match(publish().said, /earlier word of ours was changed or taken away[\s\S]*stays paused/);
  // Names taken before we come to them, with nothing of ours in them: only a signature says whose a word is.
  git(at, 'pull', '-q');
  const next = Math.floor(Date.now() / 1000);
  for (let version = next; version < next + 120; version += 1) writeFileSync(join(at, 'metadata', `${version}.status.json`), '{}');
  git(at, 'add', '-A');
  git(at, ...who, 'commit', '-qm', 'Junk');
  git(at, 'push', '-q', 'origin', 'published');
  for (let time = 0; time < 2; time += 1) assert.strictEqual(publish().status, 0);
  assert.match(published(), /paused: /);
  // A link where a folder was, which leads to the tool: nothing is written through it, and what isn't ours is not put back.
  git(at, 'pull', '-q');
  const tool = join(work, 'tool');
  mkdirSync(tool);
  writeFileSync(join(at, 'targets/status/klang-feed'), '#!/bin/bash\n');
  git(at, 'add', '-A');
  git(at, ...who, 'commit', '-qm', 'A file');
  rmSync(join(at, 'targets/status'), { recursive: true });
  symlinkSync(tool, join(at, 'targets/status'));
  git(at, 'add', '-A');
  git(at, ...who, 'commit', '-qm', 'A link');
  git(at, 'push', '-q', 'origin', 'published');
  const led = publish();
  assert.strictEqual(led.status, 0, led.said);
  assert.match(led.said, /no file of a feed/);
  assert.deepStrictEqual(readdirSync(tool), []);
  assert.match(published(), /paused: /);
  // A merge that takes the tree from before it: git tells of a path only where a merge changed it.
  git(at, 'pull', '-q');
  const tip = git(at, 'rev-parse', 'HEAD');
  const merged = git(at, ...who, 'commit-tree', `${first}^{tree}`, '-p', first, '-p', tip, '-m', 'Merge');
  git(at, 'push', '-q', 'origin', `${merged}:refs/heads/published`);
  const after = publish();
  assert.strictEqual(after.status, 0, after.said);
  assert.match(after.said, /earlier words? of ours[\s\S]*stays paused/);
  assert.match(published(), /paused: /);
  // Rules of git's own that would leave our files out, and one that is larger than any word of ours.
  git(at, 'pull', '-q');
  writeFileSync(join(at, '.gitignore'), '*.status.json\n*.snapshot.json\n');
  rmSync(join(at, 'targets/status'), { recursive: true });
  writeFileSync(join(at, 'targets/status'), 'x');
  mkdirSync(join(at, 'targets/much'));
  writeFileSync(join(at, 'targets/much/zeros'), Buffer.alloc(8_000_000));
  git(at, 'add', '-A', '--force');
  writeFileSync(join(at, '.gitattributes'), '*.json working-tree-encoding=UTF-16\n');
  git(at, 'add', '--force', '.gitattributes');
  git(at, ...who, 'commit', '-qm', 'Rules');
  git(at, 'push', '-q', 'origin', 'published');
  const ruled = publish();
  assert.strictEqual(ruled.status, 0, ruled.said);
  assert.match(published(), /paused: /);
  const names = git(REMOTE, 'ls-tree', '-r', '--name-only', 'published').split('\n');
  assert.ok(names.every((name) => /^(metadata|targets)\/[^.]/.test(name)), names.join());
  writeFileSync(join(HERE, 'feed/decisions.json'), decisions);
  commit('It knows again');
  git(at, 'pull', '-q');
  const was = git(REMOTE, 'rev-parse', 'published');
  git(at, 'rm', '-rq', 'metadata');
  git(at, '-c', 'user.name=x', '-c', 'user.email=x@example.org', 'commit', '-qm', 'Gone');
  git(at, 'push', '-q', 'origin', 'published');
  const { status, said } = publish();
  assert.strictEqual(status, 1);
  assert.match(said, /holds no feed any more/);
  git(REMOTE, 'update-ref', 'refs/heads/published', was);
  assert.strictEqual(publish().status, 0);
});

test('what was published is read back, and what ends soon is told once and is no failure', () => {
  const at = join(work, 'read-back');
  execFileSync('git', ['clone', '-q', '--branch', 'published', REMOTE, at]);
  assert.strictEqual(run('read-back.sh', { WAIT: '0' }, [at]).status, 0);
  assert.strictEqual(run('read-back.sh', { WAIT: '0' }, [join(work, 'nowhere')]).status, 1);

  // A tool that says what one says in the last weeks of an approval.
  const bin = join(work, 'late');
  mkdirSync(bin);
  writeFileSync(join(bin, 'klang-feed'), '#!/bin/bash\necho "soon: Its targets ends on 2027-06-19T00:00:00Z."\n');
  chmodSync(join(bin, 'klang-feed'), 0o755);
  const { status } = run('read-back.sh', { TELLS: 'true', PATH: [bin, env.PATH].join(delimiter) }, [at]);
  assert.strictEqual(status, 0);
  assert.strictEqual(run('read-back.sh', { PATH: [bin, env.PATH].join(delimiter) }, [at]).status, 0);
  assert.strictEqual(readFileSync(join(work, 'asked'), 'utf8').match(/issue create .*Something ends soon/g)?.length, 1);
  assert.match(readFileSync(join(work, 'soon.md'), 'utf8'), /Its targets ends on/);
});
