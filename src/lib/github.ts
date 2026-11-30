// Live GitHub data, fetched on the server and re-checked hourly (ISR), so every
// number is in the HTML. Each call falls back to the last known values, so a rate
// limit or an API change never breaks the build. GITHUB_TOKEN, if set, lifts the
// unauthenticated limits (60 REST and 10 search requests per hour per IP).

const LOGIN = "JayPokale";
const HOUR = 3600;
const UA = "Mozilla/5.0 (compatible; jaypokale.me)";

async function api<T>(path: string): Promise<T | null> {
  try {
    const token = process.env.GITHUB_TOKEN;
    const res = await fetch(`https://api.github.com/${path}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": UA,
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      next: { revalidate: HOUR },
    });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

export type Profile = {
  followers: number;
  following: number;
  publicRepos: number;
  bio: string;
  since: number;
};

const profileFallback: Profile = {
  followers: 39,
  following: 2,
  publicRepos: 142,
  bio: "JS/TS engineer. Author of Chisle. MTech CSE, IIT Hyderabad. Founder of Dare2Solve.",
  since: 2022,
};

export async function getProfile(): Promise<Profile> {
  const u = await api<{
    followers: number;
    following: number;
    public_repos: number;
    bio: string | null;
    created_at: string;
  }>(`users/${LOGIN}`);
  if (!u) return profileFallback;
  return {
    followers: u.followers,
    following: u.following,
    publicRepos: u.public_repos,
    bio: u.bio ?? profileFallback.bio,
    since: new Date(u.created_at).getUTCFullYear(),
  };
}

export type RepoStats = { stars: number; forks: number };

/** Stars and forks of my own repositories, by name. Empty if GitHub is unreachable. */
export async function getRepos(): Promise<Record<string, RepoStats>> {
  const list = await api<{ name: string; stargazers_count: number; forks_count: number }[]>(
    `users/${LOGIN}/repos?per_page=100&sort=pushed`,
  );
  return Object.fromEntries(
    (list ?? []).map((r) => [r.name, { stars: r.stargazers_count, forks: r.forks_count }]),
  );
}

export type MergedPR = { repo: string; title: string; url: string; date: string };

export type Upstream = {
  /** merged pull requests into repositories I don't own */
  merged: number;
  /** open right now, waiting on maintainers */
  open: number;
  repos: number;
  /** merged count per repository owner, e.g. { ClickHouse: 30 } */
  byOwner: Record<string, number>;
  latest: MergedPR[];
};

const upstreamFallback: Upstream = {
  merged: 103,
  open: 66,
  repos: 43,
  byOwner: {
    ClickHouse: 30,
    nilbuild: 10,
    interledger: 10,
    lancedb: 4,
    "ballerina-platform": 4,
    pydantic: 1,
    temporalio: 1,
  },
  latest: [],
};

type Search = {
  total_count: number;
  items: {
    title: string;
    html_url: string;
    repository_url: string;
    pull_request?: { merged_at: string | null };
    closed_at: string | null;
  }[];
};

const search = (q: string, page = 1) =>
  api<Search>(`search/issues?per_page=100&page=${page}&q=${encodeURIComponent(q)}`);

// `fix(SplitButton): make…` reads better as `SplitButton: make…`
const tidy = (s: string) => {
  const m = s.match(/^(?:fix|feat|perf|refactor|chore|test|build|ci)(?:\(([^)]*)\))?!?:\s*(.*)$/i);
  const t = (m ? (m[1] ? `${m[1]}: ${m[2]}` : m[2]) : s).trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
};

export async function getUpstream(): Promise<Upstream> {
  const q = `is:pr author:${LOGIN} -user:${LOGIN}`;
  const [first, open] = await Promise.all([search(`${q} is:merged`), search(`${q} is:open`)]);
  if (!first) return upstreamFallback;

  const items = [...first.items];
  for (let page = 2; items.length < Math.min(first.total_count, 1000); page++) {
    const next = await search(`${q} is:merged`, page);
    if (!next?.items.length) break;
    items.push(...next.items);
  }

  const prs = items.map((it) => ({
    repo: it.repository_url.split("/repos/")[1],
    title: tidy(it.title),
    url: it.html_url,
    date: it.pull_request?.merged_at ?? it.closed_at ?? "",
  }));
  const byOwner: Record<string, number> = {};
  for (const p of prs) {
    const owner = p.repo.split("/")[0];
    byOwner[owner] = (byOwner[owner] ?? 0) + 1;
  }

  return {
    merged: first.total_count,
    open: open?.total_count ?? upstreamFallback.open,
    repos: new Set(prs.map((p) => p.repo)).size,
    byOwner,
    // the feed shows code changes; docs-only fixes still count in the totals
    latest: prs
      .filter((p) => !/^docs?\b/i.test(p.title))
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 6),
  };
}

export type Day = { date: string; level: number; count: number; week: number; weekday: number };
export type Calendar = { total: number; days: Day[] };

/**
 * The contribution calendar from the public profile page (the GraphQL API needs a
 * token). Null if the markup changes, so the page shows a link instead.
 */
export async function getContributions(): Promise<Calendar | null> {
  try {
    const res = await fetch(`https://github.com/users/${LOGIN}/contributions`, {
      headers: { "User-Agent": UA },
      next: { revalidate: HOUR },
    });
    if (!res.ok) return null;
    const html = await res.text();

    const counts = new Map<string, number>();
    for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
      counts.set(id, parseInt(text, 10) || 0);
    }

    const days: Day[] = [];
    for (const [tag] of html.matchAll(/<td\b[^>]*ContributionCalendar-day[^>]*>/g)) {
      const attr = (k: string) => tag.match(new RegExp(`\\b${k}="([^"]*)"`))?.[1];
      const id = attr("id");
      const date = attr("data-date");
      const pos = id?.match(/-(\d+)-(\d+)$/);
      if (!id || !date || !pos) continue;
      days.push({
        date,
        level: Number(attr("data-level") ?? 0),
        count: counts.get(id) ?? 0,
        weekday: Number(pos[1]),
        week: Number(pos[2]),
      });
    }

    const total = Number(
      html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1].replace(/,/g, ""),
    );
    if (days.length < 300 || !total) return null;
    return { total, days };
  } catch {
    return null;
  }
}
