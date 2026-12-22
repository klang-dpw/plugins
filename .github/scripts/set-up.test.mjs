import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { compare } from './settings.mjs';
import { steps, TOOL } from './set-up.mjs';

const kept = (name) => JSON.parse(readFileSync(join(import.meta.dirname, '../../settings', name), 'utf8'));
const numbered = (name) => JSON.parse(JSON.stringify(kept(name)).replace('"OWNER_ID"', '7').replace('"GATE_APP_ID"', '8'));
const feed = 'https://feed.example.org/';

/** GitHub as far as these steps change it. */
function github() {
  const has = { rulesets: [], environments: [], labels: [], pages: null, variables: {}, asked: [] };
  const get = async (path) => {
    if (path.startsWith('/rulesets?')) return has.rulesets;
    if (path.startsWith('/rulesets/')) return has.rulesets.find(({ id }) => path === `/rulesets/${id}`);
    if (path === '/environments') return { environments: has.environments };
    const environment = has.environments.find(({ name }) => path === `/environments/${name}/deployment-branch-policies`);
    if (environment) return { branch_policies: environment.branches };
    if (path.startsWith('/labels/')) return has.labels.find((name) => path === `/labels/${encodeURIComponent(name)}`) ?? null;
    if (path === '/pages') return has.pages;
    if (path === '/actions/variables/FEED_ADDRESS') return has.variables.FEED_ADDRESS ?? null;
    return null;
  };
  const run = ({ method, path, body }) => {
    has.asked.push(`${method} ${path}`);
    const environment = has.environments.find(({ name }) => path.startsWith(`/environments/${name}`));
    if (path === '/rulesets') has.rulesets.push({ id: has.rulesets.length + 1, ...body });
    else if (path.endsWith('/deployment-branch-policies')) environment.branches.push(body);
    else if (path.startsWith('/environments/') && !environment) has.environments.push({ name: path.split('/').at(-1), branches: [], ...body });
    else if (path === '/labels') has.labels.push(body.name);
    else if (path === '/pages') has.pages = { ...has.pages, ...body };
    else if (path.startsWith('/actions/variables')) has.variables[body.name] = body;
  };
  return { has, get, run };
}

test('what it sets up is what the weekly look asks for, and a second time makes nothing twice', async () => {
  const { has, get, run } = github();
  for (const one of (await steps({ feed, get, files: numbered })).todo) run(one);
  assert.deepStrictEqual(await compare(get, numbered), []);
  assert.ok(has.environments.every(({ branches }) => branches.length === 1 && branches[0].name === 'main'));
  assert.equal(has.pages.cname, 'feed.example.org');
  assert.equal(has.variables.FEED_ADDRESS.value, feed);
  has.asked.length = 0;
  for (const one of (await steps({ feed, get, files: numbered })).todo) run(one);
  assert.deepStrictEqual(has.asked.filter((one) => one.startsWith('POST')), []);
});

test('nothing can run before the limits on it are there, and strangers wait for the gate', async () => {
  const { has, get, run } = github();
  const { todo, opens } = await steps({ feed, get });
  assert.equal(opens, false);
  const may = (all) => all.map(({ body }) => body?.pull_request_creation_policy).filter(Boolean);
  assert.deepStrictEqual(may(todo), ['collaborators_only']);
  const at = (path) => todo.findIndex((one) => one.path === path);
  assert.ok(at('/actions/permissions/workflow') < at('/actions/permissions'));
  assert.ok(at('/environments/feed') < at('/actions/permissions'));
  // Main keeps what needs neither the App nor the team, and the weekly look asks for no more than that.
  for (const one of todo) run(one);
  const main = has.rulesets.find(({ name }) => name === 'main');
  assert.deepStrictEqual(main.rules.map(({ type }) => type), ['deletion', 'non_fast_forward', 'required_linear_history']);
  assert.doesNotMatch(JSON.stringify(has.rulesets), /GATE_APP_ID|OWNER_ID/);
  assert.deepStrictEqual(await compare(get), []);
  // With the numbers there, anybody may propose, once main has its rules.
  const later = (await steps({ feed, get, files: numbered })).todo;
  assert.deepStrictEqual(may(later), ['all']);
  const opened = later.findIndex(({ body }) => body?.pull_request_creation_policy);
  assert.ok(opened > later.findIndex(({ what }) => what.includes('main.json')));
});

test('the tool’s repository releases from a tag alone, and has no feed', async () => {
  const { get } = github();
  const { todo, opens } = await steps({ get, ...TOOL });
  assert.equal(opens, false);
  const policies = todo.filter(({ path }) => path.endsWith('/deployment-branch-policies')).map(({ body }) => body);
  assert.deepStrictEqual(policies, [{ name: 'v*', type: 'tag' }]);
  assert.ok(!todo.some(({ path }) => /pages|variables|labels/.test(path)));
  assert.deepStrictEqual(todo.filter(({ path }) => path === '/rulesets').map(({ body }) => body.name), ['main', 'tags']);
});
