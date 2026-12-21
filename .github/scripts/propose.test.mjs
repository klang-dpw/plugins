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
const HERE = join(work, 'here');
execFileSync('git', ['init', '-q', '--bare', REMOTE]);
execFileSync('git', ['clone', '-q', top, HERE]);
mkdirSync(join(work, 'bin'));
writeFileSync(
  join(work, 'bin/gh'),
  `#!/bin/bash\nprintf '%s\\n' "$*" >> "${work}/asked"\n[ "$2" = list ] && { cat "${work}/known" 2>/dev/null; exit 0; }\n[ "$2" = create ] && echo https://github.com/acme/plugins/pull/12\nexit 0\n`,
);
chmodSync(join(work, 'bin/gh'), 0o755);

const ID = 'klang/valentine';
const last = () => {
  const revision = Number(git(HERE, 'ls-files', `publishers/${ID}`).split('\n').map((path) => /\/(\d+)\/manifest/.exec(path)?.[1] ?? 0).sort((a, b) => a - b).at(-1));
  return { revision, manifest: JSON.parse(readFileSync(join(HERE, `publishers/${ID}/${revision}/manifest.json`), 'utf8')) };
};
const finding = (change = () => {}) => {
  const { revision, manifest } = last();
  const file = manifest.install[0].files[0];
  Object.assign(manifest.release, { version: '9.9.9', tag: 'v9.9.9' });
  Object.assign(file, { url: file.url.replace(/v[\d.]+\//, 'v9.9.9/'), sha256: 'e'.repeat(64) });
  change(manifest);
  return { id: ID, after: revision, manifest: { ...manifest, revision: revision + 1 }, notes: [] };
};
const go = (found) => {
  rmSync(join(work, 'asked'), { force: true });
  writeFileSync(join(work, 'newer.json'), JSON.stringify({ format: 'klang-newer/1', found, left: [] }));
  const tool = process.env.KLANG_FEED ? [dirname(process.env.KLANG_FEED)] : [];
  const { status, stderr } = spawnSync('bash', [join(top, '.github/scripts/propose.sh'), join(work, 'newer.json')], {
    cwd: HERE,
    encoding: 'utf8',
    env: {
      ...process.env,
      ...{ PATH: [join(work, 'bin'), ...tool, process.env.PATH].join(delimiter), GH_TOKEN: 'x', APP: 'klang-gate' },
      ...{ GITHUB_REPOSITORY: 'acme/plugins', GIT_CONFIG_COUNT: '1' },
      ...{ GIT_CONFIG_KEY_0: `url.${REMOTE}.insteadOf`, GIT_CONFIG_VALUE_0: 'https://x-access-token:x@github.com/acme/plugins' },
    },
  });
  const asked = spawnSync('cat', [join(work, 'asked')], { encoding: 'utf8' }).stdout;
  return { status, stderr, asked, branches: git(REMOTE, 'branch', '--list', '--format=%(refname:short)').split('\n').filter(Boolean) };
};

test('a finding becomes a branch with that plugin alone, a pull request, and a look at it on a Mac', () => {
  const { status, stderr, asked, branches } = go([finding()]);
  assert.strictEqual(status, 0, stderr);
  assert.strictEqual(branches.length, 1);
  assert.match(branches[0], /^bot\/klang\/valentine\/[0-9a-f]{12}$/);
  assert.match(asked, /pr create .*--title Valentine 9\.9\.9/);
  assert.match(asked, /workflow run on-a-mac\.yml .*number=12/);
  const base = git(HERE, 'rev-parse', 'HEAD~1');
  const changed = git(REMOTE, 'diff', '--name-only', base, branches[0]).split('\n');
  assert.ok(changed.every((path) => path.startsWith(`publishers/${ID}/`)), changed.join());
  git(HERE, 'switch', '-q', '--force', '--detach', base);

  // The same tomorrow: it was proposed, whatever became of it.
  writeFileSync(join(work, 'known'), '12\n');
  const again = finding();
  const other = structuredClone(again);
  // And what was made ready for it comes into no other's.
  const { asked: asks, branches: all } = go([again, { ...other, id: 'klang/fogpad' }]);
  assert.doesNotMatch(asks, /pr create/);
  assert.strictEqual(all.length, 1);
  assert.strictEqual(git(HERE, 'status', '--porcelain'), '');
  rmSync(join(work, 'known'));
  git(HERE, 'switch', '-q', '--force', '--detach', base);
});

test('one that says more than a release may is left out, and the others still come', () => {
  const lies = finding((manifest) => Object.assign(manifest.product, { tagline: 'Buy this.' }));
  const { status, asked, stderr } = go([{ ...lies, id: 'klang/fogpad' }, finding()]);
  assert.strictEqual(status, 1);
  assert.match(stderr, /names klang\/valentine as klang\/fogpad/);
  assert.match(asked, /pr create .*Valentine/);
});
