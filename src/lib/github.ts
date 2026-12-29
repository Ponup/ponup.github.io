import snapshot from '../data/github.json';

export interface Repo { stars: number; pushed: string; language: string | null; license: string | null }

/** Live numbers at build time; the committed snapshot if GitHub is unavailable. */
async function load(): Promise<Record<string, Repo>> {
  try {
    const token = process.env.GITHUB_TOKEN;
    const res = await fetch('https://api.github.com/orgs/Ponup/repos?per_page=100', {
      headers: token ? { authorization: `Bearer ${token}` } : {},
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`GitHub said ${res.status}`);
    const repos: any[] = await res.json();
    const live = repos.map((r) => {
      const spdx = r.license?.spdx_id;
      return [r.name, {
        stars: r.stargazers_count,
        pushed: r.pushed_at.slice(0, 10),
        language: r.language,
        license: spdx && spdx !== 'NOASSERTION' ? spdx : null,
      }];
    });
    return { ...snapshot, ...Object.fromEntries(live) };
  } catch (err) {
    console.warn(`Using the saved GitHub numbers: ${err}`);
    return snapshot;
  }
}

// Page ids are lowercase, repository names aren't always (Selknam).
export const repos: Record<string, Repo | undefined> = Object.fromEntries(
  Object.entries(await load()).map(([name, repo]) => [name.toLowerCase(), repo]),
);
