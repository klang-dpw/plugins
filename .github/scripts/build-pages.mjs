// Builds plugins' pages from their sources (publishers/<publisher>/<plugin>/page), on a Mac that is thrown away: for each a
// draft of its next revision, with every sound made that isn't there yet. Nothing of it goes anywhere: whoever asked
// fetches it, measures it and listens.
//   build-pages.mjs <folder for what was made>
// IDS: the plugins, with a space between them. ACT: “page”; or “controls”, which only asks what their controls are, or
// “window”, which only takes a picture of each.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { argv, env } from 'node:process';

const [, , into] = argv;
/** A plugin that hangs costs its own page, and not everybody's. */
const PATIENCE = 8 * 60_000;
/** Of a package of many plugins, the first are asked. */
const PLUGINS = 6;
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
const controlsOf = (id, its) => {
  const all = pluginsOf(id).slice(0, PLUGINS).map((plugin) => ({ plugin, ...ask('page', id, '--controls', '--plugin', plugin) }));
  writeFileSync(join(its, 'controls.txt'), all.map(({ plugin, said }) => `${all.length > 1 ? `== ${plugin}\n` : ''}${said}\n`).join(''));
  return { ok: all.some(({ ok }) => ok), said: all.find(({ ok }) => !ok)?.said ?? '' };
};
/** Named as a page's first source names its pictures. */
const windowsOf = (id, its) => {
  const all = pluginsOf(id).slice(0, PLUGINS).map((plugin, index) => ask('page', id, '--window', join(its, `window${index ? `-${index + 1}` : ''}.webp`), '--plugin', plugin));
  return { ok: all.some(({ ok }) => ok), said: all.map(({ said }) => said).join('\n') };
};
const pageOf = (id, its) => {
  if (!existsSync(join('publishers', id, 'page/page.json'))) return { ok: false, said: 'It has no page/page.json here.' };
  const ended = ask('page', id);
  // A page with one sound that failed is there all the same, without it.
  if (existsSync(join('drafts', id))) cpSync(join('drafts', id), join(its, 'draft'), { recursive: true });
  return ended;
};

const does = { page: pageOf, controls: controlsOf, window: windowsOf };

const found = [];
for (const id of ids) {
  const its = join(into, id.replace('/', '-'));
  mkdirSync(its, { recursive: true });
  const { ok, said } = (does[env.ACT] ?? pageOf)(id, its);
  // What a plugin refuses is an answer like another, and nobody is mailed for it.
  found.push({ id, ok, said: said.slice(-3000) });
  console.log(`${ok ? 'made' : 'none'}  ${id}${ok ? '' : `: ${said.split('\n').at(-1)}`}`);
  // As it goes: what was made before a Mac is taken away is still there.
  writeFileSync(join(into, 'found.part'), JSON.stringify(found, null, 1));
  renameSync(join(into, 'found.part'), join(into, 'found.json'));
}
