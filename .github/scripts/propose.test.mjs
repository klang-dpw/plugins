// The bot's pull requests, with this catalog and the tool itself. The remote is a repository here; only `gh`, which would ask
// GitHub, is a program that writes down what it was asked.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join, resolve } from 'node:path';
import { after, test } from 'node:test';

const top = resolve(import.meta.dirname, '../..');
const work = mkdtempSync(join(tmpdir(), 'propose-'));
after(() => rmSync(work, { recursive: true, force: true }));
const git = (cwd, ...args) => execFileSync('git', ['-C', cwd, ...args], { encoding: 'utf8', stdio: 'pipe' }).trim();

const REMOTE = join(work, 'remote.git');
execFileSync('git', ['init', '-q', '--bare', REMOTE]);
mkdirSync(join(work, 'bin'));
writeFileSync(
  join(work, 'bin/gh'),
  `#!/bin/bash\nprintf '%s\\n' "$*" >> "${work}/asked"\n[ "$2" = list ] && { cat "${work}/known" 2>/dev/null || echo 0; }\n[ "$2" = create ] && echo https://github.com/acme/plugins/pull/12\nexit 0\n`,
);
chmodSync(join(work, 'bin/gh'), 0o755);

const ID = 'klang/valentine';
let count = 0;
/** What was measured, taken in a checkout of its own, as each run has. */
const go = (which, change = () => {}) => {
  count += 1;
  const here = join(work, `here-${count}`);
  execFileSync('git', ['clone', '-q', top, here]);
  // Git tidies up behind a commit, and takes away what a clone made meanwhile is reading.
  execFileSync('git', ['-C', here, 'config', 'maintenance.auto', 'false']);
  const revisions = git(here, 'ls-files', `publishers/${ID}`).split('\n');
  const revision = Math.max(...revisions.map((path) => Number(/\/(\d+)\/manifest/.exec(path)?.[1] ?? 0)));
  const manifest = JSON.parse(readFileSync(join(here, `publishers/${ID}/${revision}/manifest.json`), 'utf8'));
  const [file] = manifest.install[0].files;
  Object.assign(manifest.release, { version: '9.9.9', tag: 'v9.9.9' });
  Object.assign(file, { url: file.url.replace(/v[\d.]+\//, 'v9.9.9/'), sha256: 'e'.repeat(64) });
  // One waits at a time: what nobody approved yet is replaced.
  const approvals = git(here, 'ls-files', 'feed/approvals').split('\n').filter((path) => path.endsWith('/policy.json'));
  const approved = Math.max(0, ...approvals.map((path) => JSON.parse(readFileSync(join(here, path), 'utf8')).packages[ID]?.offered ?? 0));
  Object.assign(manifest, { revision: approved + 1 });
  change(manifest);
  const said = { format: 'klang-newer/1', id: ID, after: revision, manifest, notes: [] };
  rmSync(join(work, 'asked'), { force: true });
  writeFileSync(join(work, 'newer.json'), JSON.stringify(said));
  const tool = process.env.KLANG_FEED ? [dirname(process.env.KLANG_FEED)] : [];
  const { status, stderr } = spawnSync('bash', [join(top, '.github/scripts/propose.sh'), join(work, 'newer.json'), which], {
    cwd: here,
    encoding: 'utf8',
    env: {
      ...process.env,
      ...{ PATH: [join(work, 'bin'), ...tool, process.env.PATH].join(delimiter), GH_TOKEN: 'x', APP: 'klang-gate' },
      ...{ GITHUB_REPOSITORY: 'acme/plugins', GIT_CONFIG_COUNT: '1' },
      ...{ GIT_CONFIG_KEY_0: `url.${REMOTE}.insteadOf`, GIT_CONFIG_VALUE_0: 'https://x-access-token:x@github.com/acme/plugins' },
    },
  });
  const asked = spawnSync('cat', [join(work, 'asked')], { encoding: 'utf8' }).stdout;
  const branches = git(REMOTE, 'branch', '--list', '--format=%(refname:short)').split('\n').filter(Boolean);
  return { here, status, stderr, asked, branches };
};

test('what was measured becomes a branch with that plugin alone, a pull request, and a look at it on a Mac', () => {
  const { here, status, stderr, asked, branches } = go(ID);
  assert.strictEqual(status, 0, stderr);
  assert.strictEqual(branches.length, 1);
  assert.match(branches[0], /^bot\/klang\/valentine\/[0-9a-f]{12}$/);
  assert.match(asked, /pr create .*--title Valentine 9\.9\.9/);
  assert.match(asked, new RegExp(`workflow run on-a-mac\\.yml .*number=12 -f commit=${git(here, 'rev-parse', 'HEAD')}`));
  const changed = git(REMOTE, 'diff', '--name-only', git(here, 'rev-parse', 'HEAD~1'), branches[0]).split('\n');
  assert.ok(changed.every((path) => path.startsWith(`publishers/${ID}/`)), changed.join());
  assert.match(git(here, 'log', '-1', '--format=%B'), /Signed-off-by: klang-gate\[bot\]/);

  // The same tomorrow: it was proposed, whatever became of it.
  writeFileSync(join(work, 'known'), '1\n');
  const again = go(ID);
  assert.strictEqual(again.status, 0, again.stderr);
  assert.doesNotMatch(again.asked, /pr create/);
  assert.deepStrictEqual(again.branches, branches);
  rmSync(join(work, 'known'));
});

test('nothing comes of what says more than a release may, or is about another plugin', () => {
  for (const [which, change, why] of [
    [ID, (manifest) => Object.assign(manifest.product, { tagline: 'Buy this.' }), /changes no product\.tagline/],
    ['klang/fogpad', () => {}, /speaks of klang\/valentine, and not of klang\/fogpad/],
    ['../x; echo', () => {}, /^$/],
  ]) {
    const { status, stderr, asked } = go(which, change);
    assert.strictEqual(status, 1);
    assert.match(stderr, why);
    assert.strictEqual(asked, '');
  }
});
