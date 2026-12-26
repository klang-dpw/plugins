// Recording, with a tool that writes down what it was asked and a library on this machine.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { delimiter, join, resolve } from 'node:path';
import { after, before, test } from 'node:test';

const script = resolve(import.meta.dirname, 'record-examples.mjs');
const work = mkdtempSync(join(tmpdir(), 'examples-'));
const sound = Buffer.from('a sound');
const sha256 = createHash('sha256').update(sound).digest('hex');
const other = '0'.repeat(64);
const library = createServer((_, answer) => answer.end(sound));
before(async () => {
  mkdirSync(join(work, 'bin'));
  writeFileSync(
    join(work, 'bin/klang-feed'),
    `#!/bin/bash
printf '%s|' "$@" >> asked; echo >> asked
case "$*" in *--controls*) echo "Mix = 50 %"; exit 0;; *Broken*) echo "It crashed" >&2; exit 1;; esac
mkdir -p "drafts/$2" && echo "$4" > "drafts/$2/manifest.json"`,
  );
  chmodSync(join(work, 'bin/klang-feed'), 0o755);
  await new Promise((done) => library.listen(0, '127.0.0.1', done));
});
after(() => {
  library.close();
  rmSync(work, { recursive: true, force: true });
});
let count = 0;
const run = async (recipes, ...parts) => {
  const at = join(work, `run-${(count += 1)}`);
  mkdirSync(at);
  writeFileSync(join(at, 'recipes.json'), JSON.stringify(recipes));
  const env = { ...process.env, PATH: `${join(work, 'bin')}${delimiter}${process.env.PATH}`, LIBRARY: `http://127.0.0.1:${library.address().port}/` };
  const child = spawn(process.execPath, [script, 'recipes.json', join(at, 'work/made'), ...parts], { cwd: at, env });
  const status = await new Promise((done) => child.on('close', done));
  const read = (path) => (existsSync(join(at, path)) ? readFileSync(join(at, path), 'utf8') : null);
  return { status, read, found: JSON.parse(read(`work/made/found-${parts[0] ?? 0}.json`) ?? '[]') };
};
const recipe = { id: 'klang/gate', sound: { sha256, format: 'flac' }, from: 1, seconds: 6, title: 'Drums; $(id)', listen: 'x', credit: 'y', set: ['Mix=50 %', '#2:=0.5'] };

test('each recipe ends in a draft of its own, asked for word for word', async () => {
  const { status, read, found } = await run([{ id: 'klang/gate' }, recipe, { ...recipe, title: 'Two', asItIs: true }]);
  assert.strictEqual(status, 0);
  assert.deepStrictEqual(found.map(({ as, ok }) => [as, ok]), [['1', true], ['2', true], ['3', true]]);
  assert.match(read('work/made/klang-gate/controls.txt'), /Mix = 50 %/);
  assert.ok(read('work/made/klang-gate/2/manifest.json') && read('work/made/klang-gate/3/manifest.json'));
  assert.match(read('asked'), /\|--title\|Drums; \$\(id\)\|.*\|--set\|Mix=50 %\|--set\|#2:=0\.5\|/);
  assert.match(read('asked'), /\|Two\|.*--as-it-is\|/);
});

test('one that fails is told, and costs nobody else theirs', async () => {
  const { status, read, found } = await run([{ ...recipe, title: 'Broken' }, recipe, { ...recipe, sound: { sha256: other, format: 'flac' } }]);
  assert.strictEqual(status, 0);
  assert.deepStrictEqual(found.map(({ ok }) => ok), [false, true, false]);
  assert.match(found[0].said, /It crashed/);
  assert.match(found[2].said, /another sound/);
  assert.strictEqual(read('work/made/klang-gate/1/manifest.json'), null);
  assert.strictEqual((await run([{ ...recipe, title: 'Broken' }])).status, 0);
  process.env.ALL = 'yes';
  assert.strictEqual((await run([{ ...recipe, title: 'Broken' }])).status, 1);
  assert.strictEqual((await run([recipe])).status, 0);
  delete process.env.ALL;
});

test('a plugin is one Mac’s alone, and what is no recipe is refused before anything runs', async () => {
  const all = ['a', 'b', 'c'].flatMap((name) => [{ ...recipe, id: `klang/${name}` }, { ...recipe, id: `klang/${name}` }]);
  const [one, two] = [await run(all, '0', '2'), await run(all, '1', '2')];
  assert.deepStrictEqual([one, two].map(({ found }) => [...new Set(found.map(({ id }) => id))]), [['klang/a', 'klang/c'], ['klang/b']]);
  for (const wrong of [[], [{ ...recipe, id: '../x' }], [{ ...recipe, sound: { sha256: 'https://example.org', format: 'flac' } }]]) {
    const { status, read } = await run(wrong);
    assert.notStrictEqual(status, 0);
    assert.strictEqual(read('asked'), null);
  }
});
