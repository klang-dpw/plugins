// Holds what GitHub says of this repository against settings/, and prints what differs. Ends with 1 where something does, and
// with 2 where GitHub couldn't be asked.
// What only an owner of the organization is shown (its bypasses, two-factor, who may push) it can't see, and says so.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const top = join(import.meta.dirname, '../../settings');
const kept = (name) => JSON.parse(readFileSync(join(top, name), 'utf8'));

/** Where `is` lacks something of `said`, by its path: more than was said is no fault, but in a list. */
export function differs(said, is, at = '') {
  if (Array.isArray(said)) {
    const by = (one) => (one && typeof one === 'object' ? (one.type ?? one.context ?? JSON.stringify(one)) : one);
    const all = Array.isArray(is) ? is : [];
    return [
      ...said.flatMap((one) => {
        const other = all.find((each) => by(each) === by(one));
        return other === undefined ? [`${at}: lacks ${by(one)}`] : differs(one, other, `${at}[${by(one)}]`);
      }),
      ...all.filter((one) => !said.some((each) => by(each) === by(one))).map((one) => `${at}: has ${by(one)} besides`),
    ];
  }
  if (said && typeof said === 'object')
    return Object.entries(said).flatMap(([name, one]) => differs(one, is?.[name], at ? `${at}.${name}` : name));
  return said === is ? [] : [`${at}: is ${JSON.stringify(is) ?? 'not there'}, and settings/ says ${JSON.stringify(said)}`];
}

/**
 * A ruleset as it can be asked for now. GitHub takes main's only with the numbers of the gate's App and the owner's team: until
 * they are written in, what stands of it is what names neither, so that main is at least never written over or deleted.
 */
export function rulesOf(said) {
  if (!/"(GATE_APP_ID|OWNER_ID)"/.test(JSON.stringify(said))) return said;
  return { ...said, bypass_actors: [], rules: said.rules.filter(({ parameters }) => !parameters) };
}
export const isGated = (main) => rulesOf(main) === main;

const RULES = ['main.json', 'tags.json', 'published.json'];
export async function compare(get, files = kept) {
  const found = [];
  const rulesets = await get('/rulesets?per_page=100');
  for (const file of RULES) {
    const { bypass_actors: _, ...said } = rulesOf(files(file));
    const listed = rulesets.find(({ name, target }) => name === said.name && target === said.target);
    if (!listed) found.push(`${file}: there is no such ruleset`);
    else found.push(...differs(said, await get(`/rulesets/${listed.id}`)).map((one) => `${file}: ${one}`));
  }
  for (const { name } of rulesets)
    if (!RULES.some((file) => kept(file).name === name)) found.push(`there is a ruleset “${name}” besides`);
  const { environments: said } = kept('repository.json');
  const { environments } = await get('/environments');
  for (const name of Object.keys(said)) {
    const is = environments.find((one) => one.name === name);
    if (!is) found.push(`there is no environment “${name}”`);
    else if (!is.deployment_branch_policy?.custom_branch_policies) found.push(`the environment “${name}” is open to every branch`);
  }
  for (const { name } of environments) if (!Object.hasOwn(said, name)) found.push(`there is an environment “${name}” besides`);
  return found;
}

if (import.meta.main) {
  const { GITHUB_API_URL: api = 'https://api.github.com', GITHUB_REPOSITORY: repository, GH_TOKEN: token } = process.env;
  const asked = compare(async (path) => {
    const answer = await fetch(`${api}/repos/${repository}${path}`, {
      headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json' },
      signal: AbortSignal.timeout(30_000),
    });
    if (!answer.ok) throw new Error(`${path}: ${answer.status}`);
    return answer.json();
  });
  const found = await asked.catch((error) => {
    console.log(`GitHub couldn’t be asked, so nobody knows whether they still are: ${error.message}`);
    process.exit(2);
  });
  for (const one of found) console.log(`- ${one}`);
  if (found.length) console.log('\nThe rest of settings/repository.json is shown to an owner alone, so it wasn’t compared: who may go around the rules and who may push, two-factor sign-in, whose runs wait for a yes, what a run’s token may do, which actions may run, and how things are merged. Look at those too.');
  process.exitCode = found.length ? 1 : 0;
}
