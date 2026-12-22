import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { compare } from './settings.mjs';

const kept = (name) => JSON.parse(readFileSync(join(import.meta.dirname, '../../settings', name), 'utf8'));
/** As it is once the App and the team are there. */
const numbered = (name) => JSON.parse(JSON.stringify(kept(name)).replace('"OWNER_ID"', '7').replace('"GATE_APP_ID"', '8'));
const github = (change = () => {}) => {
  const all = { main: { id: 1, ...numbered('main.json') }, tags: { id: 2, ...kept('tags.json') }, published: { id: 3, ...kept('published.json') } };
  const names = Object.keys(kept('repository.json').environments);
  const environments = names.map((name) => ({ name, deployment_branch_policy: { custom_branch_policies: true } }));
  change(all, environments);
  return async (path) => {
    if (path.startsWith('/rulesets?')) return Object.values(all).map(({ id, name, target }) => ({ id, name, target }));
    if (path === '/environments') return { environments };
    return Object.values(all).find(({ id }) => path === `/rulesets/${id}`);
  };
};

test('as it is written nothing differs, and each thing that is loosened is told', async () => {
  assert.deepStrictEqual(await compare(github(), numbered), []);
  const rule = (all, type) => all.main.rules.find((one) => one.type === type);
  for (const [change, says] of [
    [(all) => { all.main.enforcement = 'disabled'; }, /main\.json: enforcement: is "disabled"/],
    [(all) => { rule(all, 'pull_request').parameters.require_code_owner_review = false; }, /require_code_owner_review: is false/],
    [(all) => { rule(all, 'required_status_checks').parameters.required_status_checks[0].integration_id = 15368; }, /integration_id: is 15368/],
    [(all) => { all.main.rules = all.main.rules.filter(({ type }) => type !== 'deletion'); }, /lacks deletion/],
    [(all) => { delete all.tags; }, /tags\.json: there is no such ruleset/],
    [(all) => { all.published.rules.pop(); }, /published\.json: rules: lacks required_linear_history/],
    [(_, environments) => { environments[0].deployment_branch_policy = null; }, /is open to every branch/],
    [(_, environments) => void environments.push({ name: 'more' }), /environment “more” besides/],
  ]) {
    const found = await compare(github(change), numbered);
    assert.strictEqual(found.length, 1, found.join('\n'));
    assert.match(found[0], says);
  }
});
