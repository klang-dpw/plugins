// Builds plugins' pages from their sources (publishers/<publisher>/<plugin>/page), on a Mac that is thrown away: for each a
// draft of its next revision, with every sound made that isn't there yet. Nothing of it goes anywhere: whoever asked
// fetches it, measures it and listens.
//   record-examples.mjs <folder for what was made> [<part> <of how many>]
// IDS: the plugins, with a space between them. ACT: “page”, or “controls”, which only asks what their controls are.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { argv, env, exit } from 'node:process';

const [, , into, part = '0', parts = '1'] = argv;
/** A plugin that hangs costs its own page, and not everybody's. */
const PATIENCE = 8 * 60_000;
const ids = [...new Set((env.IDS ?? '').split(/\s+/).filter(Boolean))];
if (!ids.length) throw new Error('Say which plugins.');
for (const id of ids) if (!/^[a-z0-9-]+\/[a-z0-9-]+$/.test(id)) throw new Error(`“${id}” is no plugin's name, as klang/gate is.`);
mkdirSync(into, { recursive: true });

const ask = (...args) => {
  const { status, stdout, stderr, error } = spawnSync('klang-feed', args, { encoding: 'utf8', timeout: PATIENCE, maxBuffer: 1 << 26 });
  return { ok: status === 0, said: `${stdout ?? ''}${stderr ?? ''}${error ? ` ${error.message}` : ''}`.trim() };
};
/** Every plugin that its package holds, as each has controls of its own. */
const pluginsOf = (id) => {
  const newest = Math.max(...readdirSync(join('publishers', id)).filter((name) => /^\d+$/.test(name)).map(Number));
  return JSON.parse(readFileSync(join('publishers', id, String(newest), 'manifest.json'), 'utf8')).contents.plugins.map(({ name }) => name);
};

const found = [];
for (const id of ids.filter((_, index) => index % Number(parts) === Number(part))) {
  const its = join(into, id.replace('/', '-'));
  mkdirSync(its, { recursive: true });
  let ended;
  if (env.ACT === 'controls') {
    const all = pluginsOf(id).slice(0, 6).map((plugin) => ({ plugin, ...ask('page', id, '--controls', '--plugin', plugin) }));
    ended = { ok: all.some(({ ok }) => ok), said: all.find(({ ok }) => !ok)?.said ?? '' };
    writeFileSync(join(its, 'controls.txt'), all.map(({ plugin, said }) => `${all.length > 1 ? `== ${plugin}\n` : ''}${said}\n`).join(''));
  } else if (env.ACT === 'window') {
    // Named as the page's first source names its pictures.
    const all = pluginsOf(id).slice(0, 6).map((plugin, index) => ask('page', id, '--window', join(its, `window${index ? `-${index + 1}` : ''}.webp`), '--plugin', plugin));
    ended = { ok: all.some(({ ok }) => ok), said: all.map(({ said }) => said).join('\n') };
  } else {
    ended = existsSync(join('publishers', id, 'page/page.json')) ? ask('page', id) : { ok: false, said: 'It has no page/page.json here.' };
    // A page with one sound that failed is there all the same, without it.
    if (existsSync(join('drafts', id))) cpSync(join('drafts', id), join(its, 'draft'), { recursive: true });
  }
  found.push({ id, ok: ended.ok, said: ended.said.slice(-3000) });
  console.log(`${ended.ok ? 'made' : 'none'}  ${id}${ended.ok ? '' : `: ${ended.said.split('\n').at(-1)}`}`);
  // As it goes: what was made before a Mac is taken away is still there.
  writeFileSync(join(into, 'found.part'), JSON.stringify(found, null, 1));
  renameSync(join(into, 'found.part'), join(into, `found-${part}.json`));
}
// What a plugin refuses is an answer like another, and nobody is mailed for it. Only a try of this itself needs all of them.
if (env.ALL && !found.every(({ ok }) => ok)) exit(1);
