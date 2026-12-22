// Sets a public repository of ours up on GitHub as settings/ says, by its owner:
//   GH_TOKEN=$(gh auth token) node .github/scripts/set-up.mjs --feed https://feed.example.org/     this one
//   GH_TOKEN=$(gh auth token) node .github/scripts/set-up.mjs --tool                               klang-feed's
// says what it would do, and does it with `--yes`. It can be run again: what is there already is set to the same. It makes no key,
// no team and no App, and changes nobody's rights.
// Until the gate's App and the owner's team have their numbers in settings/main.json, nobody outside may propose anything.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { differs, isGated, rulesOf } from './settings.mjs';

const kept = (name) => JSON.parse(readFileSync(join(import.meta.dirname, '../../settings', name), 'utf8'));
const LABELS = { color: 'ededed' };

/** Every step, in order: what for, and what GitHub is asked. `get` answers null where there is nothing. No `feed`: it has none. */
export async function steps({ feed, get, files = kept, rulesets = ['main.json', 'tags.json', 'published.json'] }) {
  const said = files('repository.json');
  const opens = said.pull_requests_from !== 'collaborators' && isGated(files('main.json'));
  const todo = [];
  const step = (what, method, path, body) => todo.push({ what, method, path, body });

  step('what people see and how things are merged', 'PATCH', '', {
    allow_squash_merge: said.merge.squash,
    allow_merge_commit: said.merge.merge_commit,
    allow_rebase_merge: said.merge.rebase,
    allow_auto_merge: said.merge.auto_merge,
    delete_branch_on_merge: said.merge.delete_branch_on_merge,
    web_commit_signoff_required: said.merge.commits_made_on_the_web_are_signed_off,
    has_issues: said.features.issues,
    has_wiki: said.features.wiki,
    has_projects: said.features.projects,
    ...(opens ? {} : { pull_request_creation_policy: 'collaborators_only' }),
    security_and_analysis: {
      secret_scanning: { status: 'enabled' },
      secret_scanning_push_protection: { status: 'enabled' },
    },
  });
  step('people can report a flaw in private', 'PUT', '/private-vulnerability-reporting');
  step('a release can’t be changed', 'PUT', '/immutable-releases');

  // What a run may do is settled before the first one can start.
  step('a run’s own token only reads', 'PUT', '/actions/permissions/workflow', {
    default_workflow_permissions: said.actions.default_token,
    can_approve_pull_request_reviews: said.actions.may_approve_pull_requests,
  });
  const there = (await get('/rulesets?per_page=100')) ?? [];
  for (const file of rulesets) {
    const rules = rulesOf(files(file));
    const listed = there.find(({ name, target }) => name === rules.name && target === rules.target);
    step(`the rules of ${file}`, listed ? 'PUT' : 'POST', listed ? `/rulesets/${listed.id}` : '/rulesets', rules);
  }
  // Not before main has its rules: GitHub might refuse those.
  if (opens) step('anybody may propose', 'PATCH', '', { pull_request_creation_policy: 'all' });
  for (const [name, { branches, tags = [] }] of Object.entries(said.environments)) {
    step(`the environment “${name}”`, 'PUT', `/environments/${name}`, {
      deployment_branch_policy: { protected_branches: false, custom_branch_policies: true },
    });
    const has = (await get(`/environments/${name}/deployment-branch-policies`))?.branch_policies ?? [];
    const may = [...branches.map((one) => ({ name: one, type: 'branch' })), ...tags.map((one) => ({ name: one, type: 'tag' }))];
    for (const one of may)
      if (!has.some((each) => each.name === one.name))
        step(`  only ${one.name} may use it`, 'POST', `/environments/${name}/deployment-branch-policies`, one);
  }
  for (const name of said.labels)
    if (!(await get(`/labels/${encodeURIComponent(name)}`))) step(`the label “${name}”`, 'POST', '/labels', { name, ...LABELS });

  if (feed) {
    const { hostname, href } = new URL(feed);
    const pages = await get('/pages');
    if (!pages) step('Pages, from Actions', 'POST', '/pages', { build_type: 'workflow' });
    if (!hostname.endsWith('.github.io') && pages?.cname !== hostname)
      step(`Pages answers at ${hostname}`, 'PUT', '/pages', { cname: hostname, build_type: 'workflow' });
    const told = await get('/actions/variables/FEED_ADDRESS');
    if (told?.value !== href)
      step('where Macs read the feed', told ? 'PATCH' : 'POST', `/actions/variables${told ? '/FEED_ADDRESS' : ''}`, { name: 'FEED_ADDRESS', value: href });
  }

  step('Actions: on, GitHub’s own alone, each named by its digest', 'PUT', '/actions/permissions', {
    enabled: true,
    allowed_actions: 'selected',
    sha_pinning_required: true,
  });
  step('  none of anybody else', 'PUT', '/actions/permissions/selected-actions', {
    github_owned_allowed: true,
    verified_allowed: false,
    patterns_allowed: [],
  });
  step('  a stranger’s run waits for a yes', 'PUT', '/actions/permissions/fork-pr-contributor-approval', {
    approval_policy: 'all_external_contributors',
  });
  return { todo, opens };
}

/** What differs for the tool's repository, which has no feed and no gate. */
export const TOOL = { files: (name) => kept(`klang-feed/${name}`), rulesets: ['main.json', 'tags.json'] };

if (import.meta.main) {
  const { values } = parseArgs({ options: { feed: { type: 'string' }, tool: { type: 'boolean' }, yes: { type: 'boolean' } } });
  const token = process.env.GH_TOKEN;
  const repository = values.tool ? 'klang-dpw/klang-feed' : 'klang-dpw/plugins';
  if (!token || (values.tool ? values.feed : !/^https:\/\//.test(values.feed ?? ''))) {
    console.error('GH_TOKEN=$(gh auth token) node .github/scripts/set-up.mjs --feed https://<where Macs read it>/ [--yes], or --tool');
    process.exit(2);
  }
  const ask = async (method, path, body) =>
    fetch(`https://api.github.com/repos/${repository}${path}`, {
      method,
      headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28' },
      signal: AbortSignal.timeout(30_000),
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
  const get = async (path) => {
    const answer = await ask('GET', path);
    if (answer.ok) return answer.json();
    // A private repository without a plan for it says 403 of what it can't have.
    if (answer.status === 404 || (!values.yes && answer.status === 403)) return null;
    throw new Error(`GET ${path}: ${answer.status}`);
  };
  const { private: hidden } = (await get('')) ?? {};
  if (hidden !== false && values.yes) {
    console.error('It is not public yet: GitHub refuses half of this until it is. Nothing was changed.');
    process.exit(1);
  }
  const { todo, opens } = await steps({ feed: values.feed, get, ...(values.tool ? TOOL : {}) });
  for (const { what, method, path, body } of todo) {
    if (!values.yes) {
      console.log(`would set: ${what}\n    ${method} ${path || '/'} ${body ? JSON.stringify(body).slice(0, 200) : ''}`);
      continue;
    }
    const answer = await ask(method, path, body);
    // The organization may have settled it for all of its repositories: well, where it says the same.
    if (answer.status === 409 && differs(body, await get(path)).length === 0) {
      console.log(`✓ ${what}, as the organization says already`);
      continue;
    }
    if (!answer.ok) {
      console.error(`✗ ${what}: ${answer.status} ${(await answer.text()).slice(0, 400)}\nStopped here. Run it again once that is mended.`);
      process.exit(1);
    }
    console.log(`✓ ${what}`);
  }
  console.log(opens ? '\nAnybody may propose here.' : '\nOnly collaborators may propose here.');
}
