// Building pages, with a tool that writes down what it was asked and makes a page or doesn't.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join, resolve } from 'node:path';
import { after, before, test } from 'node:test';

const script = resolve(import.meta.dirname, 'build-pages.mjs');
const work = mkdtempSync(join(tmpdir(), 'pages-'));
before(() => {
  mkdirSync(join(work, 'bin'));
  writeFileSync(
    join(work, 'bin/klang-feed'),
    `#!/bin/bash
printf '%s|' "$@" >> asked; echo >> asked
case "$*" in *--controls*broken*) echo "It crashed" >&2; exit 1;; *--controls*) echo "#1 Mix: 0% … 100% (50%)"; exit 0;; *crash*) echo "It crashed" >&2; exit 1;; esac
mkdir -p "drafts/$2" && echo '{}' > "drafts/$2/manifest.json"
case "$*" in *half*) echo "Not made: Drums: it hung"; exit 1;; esac`,
  );
  chmodSync(join(work, 'bin/klang-feed'), 0o755);
});
after(() => rmSync(work, { recursive: true, force: true }));
let count = 0;
const run = (ids, act = 'page', plugins = ['Gate']) => {
  const at = join(work, `run-${(count += 1)}`);
  for (const id of ids.split(' ').filter((id) => /^[\w/-]+$/.test(id))) {
    for (const revision of ['1', '2']) {
      mkdirSync(join(at, 'publishers', id, revision), { recursive: true });
      const contents = { plugins: (revision === '2' ? plugins : ['Old']).map((name) => ({ name })) };
      writeFileSync(join(at, 'publishers', id, revision, 'manifest.json'), JSON.stringify({ contents }));
    }
    if (id.endsWith('bare')) continue;
    mkdirSync(join(at, 'publishers', id, 'page'), { recursive: true });
    writeFileSync(join(at, 'publishers', id, 'page/page.json'), '{}');
  }
  mkdirSync(at, { recursive: true });
  const env = { ...process.env, PATH: `${join(work, 'bin')}${delimiter}${process.env.PATH}`, IDS: ids, ACT: act };
  const { status } = spawnSync(process.execPath, [script, 'made'], { cwd: at, env });
  const read = (path) => (existsSync(join(at, path)) ? readFileSync(join(at, path), 'utf8') : null);
  return { status, read, found: JSON.parse(read('made/found.json') ?? '[]') };
};

test('each page ends in a draft of its own, and one that fails costs nobody else theirs', () => {
  const { status, read, found } = run('klang/one klang/crash klang/bare klang/half klang/one');
  assert.strictEqual(status, 0);
  assert.deepStrictEqual(found.map(({ id, ok }) => [id, ok]), [['klang/one', true], ['klang/crash', false], ['klang/bare', false], ['klang/half', false]]);
  assert.ok(read('made/klang-one/draft/manifest.json'));
  assert.strictEqual(read('made/klang-crash/draft/manifest.json'), null);
  // One of its sounds failed: the page is there without it, and it is told.
  assert.ok(read('made/klang-half/draft/manifest.json'));
  assert.match(found[3].said, /Not made: Drums/);
});

test('a picture is taken of every plugin’s window, and named as its page names it', () => {
  const { read, found } = run('klang/two', 'window', ['Gate', 'Gate Mono']);
  assert.deepStrictEqual(found.map(({ ok }) => ok), [true]);
  assert.match(read('asked'), /\|--window\|made\/klang-two\/window.webp\|--plugin\|Gate\|\n.*window-2.webp\|--plugin\|Gate Mono\|/);
});

test('every plugin of the newest package says what its controls are', () => {
  const { read, found } = run('klang/two', 'controls', ['Gate', 'broken']);
  assert.deepStrictEqual(found.map(({ ok }) => ok), [true]);
  assert.match(read('made/klang-two/controls.txt'), /^== Gate\n#1 Mix: .*\n== broken\nIt crashed\n$/);
  assert.doesNotMatch(read('asked'), /Old/);
});

test('what is no plugin’s name is refused before anything runs', () => {
  for (const ids of ['', '../x', 'klang/$(id)']) {
    const { status, read } = run(ids);
    assert.notStrictEqual(status, 0);
    assert.strictEqual(read('asked'), null);
  }
});
