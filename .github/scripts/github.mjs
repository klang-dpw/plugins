// GitHub, as these scripts ask it: one repository, by one token.
const MOST = 5_000_000;
/** Of a hundred each: as far back as is looked. */
const PAGES = 10;

export function github({ api, repository, token }) {
  const headers = {
    authorization: `Bearer ${token}`,
    accept: 'application/vnd.github+json',
    'x-github-api-version': '2022-11-28',
  };
  const ask = async (path, method = 'GET', body) => {
    const answer = await fetch(`${api}/repos/${repository}${path}`, {
      ...{ method, headers, signal: AbortSignal.timeout(60_000) },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    if (!answer.ok) throw new Error(`${method} ${path}: ${answer.status}`);
    return answer;
  };
  const get = async (path) => (await ask(path)).json();
  return {
    get,
    send: async (method, path, body) => (await ask(path, method, body)).json(),
    /** Where GitHub answers with nothing. */
    tell: async (method, path, body) => void (await ask(path, method, body)),
    /** Every one of a list, page by page, or up to where `enough` says so. `path` has its question mark. */
    all: async (path, { of = (answer) => answer, enough = () => false } = {}) => {
      const found = [];
      for (let page = 1; page <= PAGES; page += 1) {
        const some = of(await get(`${path}&per_page=100&page=${page}`));
        found.push(...some);
        if (some.length < 100 || enough(some)) break;
      }
      return found;
    },
    bytes: async (path) => {
      const answer = await ask(path);
      if (Number(answer.headers.get('content-length') ?? 0) > MOST) throw new Error('It is too large.');
      const all = Buffer.from(await answer.arrayBuffer());
      if (all.length > MOST) throw new Error('It is too large.');
      return all;
    },
  };
}
