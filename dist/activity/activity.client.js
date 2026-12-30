import { z } from 'zod';
const endpoints = { github: 'https://api.github.com', gitee: 'https://gitee.com/api/v5' };
const identity = z.object({ login: z.string() });
const repository = z.object({
    id: z.number().int(),
    full_name: z.string(),
    private: z.boolean().optional(),
    visibility: z.string().nullish(),
    owner: identity,
    pushed_at: z.string().nullish(),
});
const hash = z.string().regex(/^[a-f0-9]{40}$/);
const branch = z.object({ commit: z.object({ sha: hash }) });
const commit = z.object({
    sha: hash,
    author: identity.nullish(),
    commit: z.object({
        author: z.object({ date: z.string() }).nullish(),
        message: z.string().nullish(),
    }),
});
const savedCommit = z.object({ sha: hash, at: z.string(), title: z.string() });
const savedRepo = z.object({
    id: z.number().int(),
    publicPath: z.string().nullable(),
    pushed: z.string().nullable(),
    checked: z.number(),
    items: z.array(savedCommit),
});
export const snapshotSchema = z.object({
    user: z.string(),
    authenticated: z.boolean(),
    repos: z.array(savedRepo),
    partial: z.boolean(),
});
const same = (a, b) => a.toLowerCase() === b.toLowerCase();
export class SourceError extends Error {
    status;
    constructor(status) {
        super('Platform status ' + status);
        this.status = status;
    }
}
export class ActivityClient {
    platform;
    account;
    constructor(platform, account) {
        this.platform = platform;
        this.account = account;
    }
    async get(path) {
        const headers = {
            Accept: 'application/json',
            'User-Agent': 'xvo1d-activity',
        };
        if (this.account.token)
            headers.Authorization =
                (this.platform === 'github' ? 'Bearer ' : 'token ') + this.account.token;
        const response = await fetch(endpoints[this.platform] + path, {
            headers,
            redirect: 'error',
            signal: AbortSignal.timeout(18000),
        });
        if (!response.ok)
            throw new SourceError(response.status);
        return response;
    }
    async *pages(path, schema, params = {}) {
        for (let page = 1; page <= 10000; page++) {
            const query = new URLSearchParams({ ...params, per_page: '100', page: String(page) });
            const r = await this.get(path + '?' + query.toString());
            const rows = z.array(schema).parse(await r.json());
            yield* rows;
            if (!rows.length ||
                (!r.headers.get('link')?.includes('rel="next"') &&
                    Number(r.headers.get('total_page')) <= page &&
                    rows.length < 100))
                return;
        }
        throw new Error('Incomplete pagination');
    }
    async collect(path) {
        // Merge branch tips first. Gitee's username query can return no results for linked authors.
        const tips = new Set();
        for await (const b of this.pages(path + '/branches', branch))
            tips.add(b.commit.sha);
        const items = new Map();
        const visited = new Set();
        for (const sha of tips) {
            if (visited.has(sha))
                continue;
            for await (const row of this.pages(path + '/commits', commit, { sha })) {
                visited.add(row.sha);
                if (!row.author || !same(row.author.login, this.account.user) || !row.commit.author)
                    continue;
                const date = Date.parse(row.commit.author.date);
                if (!Number.isFinite(date))
                    continue;
                const at = new Date(date + 28800000).toISOString().slice(0, 19) + '+08:00';
                const title = row.commit.message
                    ?.trim()
                    .split(/[\r\n]/)[0]
                    ?.slice(0, 160);
                items.set(row.sha, { sha: row.sha, at, title: title?.length ? title : '无标题提交' });
            }
        }
        return [...items.values()];
    }
    async sync(previous) {
        const { user, token } = this.account;
        const authenticated = Boolean(token);
        if (authenticated) {
            const account = identity.parse(await (await this.get('/user')).json());
            if (!same(account.login, user))
                throw new SourceError(401);
        }
        const old = new Map(previous?.user === user && previous.authenticated === authenticated
            ? previous.repos.map((r) => [r.id, r])
            : []);
        const repos = [];
        let partial = false;
        const path = authenticated ? '/user/repos' : '/users/' + encodeURIComponent(user) + '/repos';
        const params = authenticated
            ? {
                visibility: 'all',
                affiliation: 'owner,collaborator,organization_member' +
                    (this.platform === 'gitee' ? ',enterprise_member' : ''),
            }
            : {};
        for await (const repo of this.pages(path, repository, params)) {
            const parts = repo.full_name.split('/');
            if (parts.length !== 2 || parts.some((p) => !p || p === '.' || p === '..'))
                throw new Error('Invalid repository path');
            const own = same(repo.owner.login, user) && same(parts[0], user);
            if (!authenticated && (!own || repo.private !== false))
                continue;
            const name = parts.map(encodeURIComponent).join('/');
            const publicPath = own && repo.private === false && (!repo.visibility || repo.visibility === 'public')
                ? name
                : null;
            const before = old.get(repo.id);
            const pushed = repo.pushed_at ?? null;
            if (before && pushed && before.pushed === pushed && Date.now() - before.checked < 86400000) {
                repos.push({ ...before, publicPath });
                continue;
            }
            try {
                const items = await this.collect('/repos/' + name);
                repos.push({ id: repo.id, pushed, publicPath, items, checked: Date.now() });
            }
            catch (e) {
                if (e instanceof SourceError && [401, 429].includes(e.status))
                    throw e;
                if (e instanceof SourceError && e.status === 409)
                    continue;
                partial = true;
                // Don't leak old details after an access change. Retry incomplete repositories next run.
                if (before && !(e instanceof SourceError && [403, 404].includes(e.status)))
                    repos.push({ ...before, publicPath });
            }
        }
        if (partial && !repos.length)
            throw new Error('No repositories synchronized');
        return { user, authenticated, repos, partial };
    }
}
function restrictedTitle(title) {
    return title.replace(/(?:https?:\/\/|git@|www\.)\S+|\S+@\S+\.\S+|\b(?:gh[pousr]_|github_pat_|sk-)[\w-]+/gi, '[已隐藏]');
}
export function mergeActivity(sources) {
    const entries = new Map();
    for (const platform of ['github', 'gitee']) {
        for (const { publicPath, items } of sources[platform]?.repos ?? []) {
            for (const c of items) {
                const prior = entries.get(c.sha);
                // A restricted copy always takes precedence over a public mirror.
                if (!publicPath) {
                    entries.set(c.sha, c);
                    continue;
                }
                if (prior && !('links' in prior))
                    continue;
                const entry = prior ?? {
                    ...c,
                    repo: decodeURIComponent(publicPath.split('/')[1]),
                    links: {},
                };
                entry.links[platform] = 'https://' + platform + '.com/' + publicPath + '/commit/' + c.sha;
                entries.set(c.sha, entry);
            }
        }
    }
    return [...entries.values()]
        .sort((a, b) => b.at.localeCompare(a.at))
        .map((c) => ('links' in c ? c : { date: c.at.slice(0, 10), title: restrictedTitle(c.title) }));
}
//# sourceMappingURL=activity.client.js.map