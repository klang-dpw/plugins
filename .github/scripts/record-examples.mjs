// Records sound examples by recipe, on a Mac that is thrown away: for each a draft of the plugin's next revision with both
// sides in it, or why there is none. Nothing of it goes anywhere: whoever asked fetches it, measures it and listens.
//   record-examples.mjs <recipes.json> <folder for what was made> [<part> <of how many>]
// One recipe: { id, plugin?, sound: { sha256, format }, from, seconds, title, listen, credit, set: [], asItIs? }
// Without a sound it is only asked what its controls are.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { argv, env, exit } from 'node:process';

const [, , from, into, part = '0', parts = '1'] = argv;
/** Klang's own library, where each sound lies by its digest. It is told apart by that alone. */
const LIBRARY = env.LIBRARY ?? 'https://klang-samples.dahlbom.io/files/';
/** A plugin that hangs costs its own examples, and not everybody's. */
const PATIENCE = 6 * 60_000;
const recipes = JSON.parse(readFileSync(from, 'utf8'));
if (!Array.isArray(recipes) || !recipes.length) throw new Error('There is no recipe.');
for (const { id, sound } of recipes) {
  if (!/^[a-z0-9-]+\/[a-z0-9-]+$/.test(id)) throw new Error(`“${id}” is no plugin's name, as klang/gate is.`);
  if (sound && !(/^[0-9a-f]{64}$/.test(sound.sha256) && /^(flac|wav)$/.test(sound.format)))
    throw new Error(`${id}: its sound is no digest of the library's.`);
}
// All of one plugin's on one Mac, as its file is brought there.
const ids = [...new Set(recipes.map(({ id }) => id))].filter((_, index) => index % Number(parts) === Number(part));
mkdirSync(into, { recursive: true });

const sounds = new Map();
async function bring({ sha256, format }) {
  const path = join(into, '..', `sound-${sha256}.${format}`);
  if (sounds.has(path)) return path;
  const answer = await fetch(`${LIBRARY}${sha256}.${format}`);
  if (!answer.ok) throw new Error(`The library answered ${answer.status}.`);
  const bytes = Buffer.from(await answer.arrayBuffer());
  if (createHash('sha256').update(bytes).digest('hex') !== sha256) throw new Error('The library sent another sound.');
  writeFileSync(path, bytes);
  return sounds.set(path, true), path;
}
const ask = (...args) => {
  const { status, stdout, stderr, error } = spawnSync('klang-feed', args, { encoding: 'utf8', timeout: PATIENCE, maxBuffer: 1 << 26 });
  return { ok: status === 0, said: `${stdout ?? ''}${stderr ?? ''}${error ? ` ${error.message}` : ''}`.trim() };
};

const found = [];
for (const id of ids) {
  const its = join(into, id.replace('/', '-'));
  mkdirSync(its, { recursive: true });
  const which = ({ plugin }) => (plugin ? ['--plugin', plugin] : []);
  for (const [index, recipe] of recipes.filter((one) => one.id === id).entries()) {
    const as = String(index + 1);
    let ended;
    if (!recipe.sound) {
      ended = ask('example', id, '--controls', ...which(recipe));
      writeFileSync(join(its, 'controls.txt'), `${ended.said}\n`);
    } else {
      rmSync(join('drafts', id), { recursive: true, force: true });
      try {
        const { title, listen, credit, seconds, set = [] } = recipe;
        ended = ask(
          ...['example', id, '--sound', await bring(recipe.sound), '--from', String(recipe.from ?? 0), '--seconds', String(seconds)],
          ...['--title', title, '--listen', listen, '--credit', credit, ...which(recipe)],
          ...(recipe.asItIs ? ['--as-it-is'] : []),
          ...set.flatMap((one) => ['--set', one]),
        );
      } catch (error) {
        ended = { ok: false, said: String(error.message ?? error) };
      }
      if (ended.ok && existsSync(join('drafts', id))) cpSync(join('drafts', id), join(its, as), { recursive: true });
    }
    found.push({ id, as, title: recipe.title ?? null, ok: ended.ok, said: ended.ok && !recipe.sound ? '' : ended.said.slice(-1500), recipe });
    console.log(`${ended.ok ? 'made' : 'none'}  ${id} ${as}${ended.ok ? '' : `: ${ended.said.split('\n').at(-1)}`}`);
    // As it goes: what was made before a Mac is taken away is still there.
    writeFileSync(join(into, 'found.part'), JSON.stringify(found, null, 1));
    renameSync(join(into, 'found.part'), join(into, `found-${part}.json`));
  }
}
// What a plugin refuses is an answer like another, and nobody is mailed for it. Only a try of this itself needs all of them.
if (env.ALL && !found.every(({ ok }) => ok)) exit(1);
