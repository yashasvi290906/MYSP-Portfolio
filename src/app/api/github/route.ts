import { NextResponse } from 'next/server';

export const revalidate = 3600;

interface RepoTelemetry {
  name: string;
  stars: number;
  language: string | null;
  pushedAt: string;
  url: string;
}

const FALLBACK_REPOS: RepoTelemetry[] = [
  { name: 'ResQ', stars: 0, language: 'Python', pushedAt: '', url: 'https://github.com/yashasvi290906/ResQ' },
  { name: 'VYOM', stars: 0, language: 'Java', pushedAt: '', url: 'https://github.com/yashasvi290906/VYOM' },
  { name: 'trainblock', stars: 0, language: 'TypeScript', pushedAt: '', url: 'https://github.com/yashasvi290906/trainblock' },
];

export async function GET() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'MYSP-Portfolio',
  };

  try {
    const [userRes, reposRes, prsRes] = await Promise.all([
      fetch('https://api.github.com/users/yashasvi290906', { headers, next: { revalidate: 3600 } }),
      fetch('https://api.github.com/users/yashasvi290906/repos?per_page=100&sort=updated', {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch('https://api.github.com/search/issues?q=author:yashasvi290906+type:pr&per_page=1', {
        headers,
        next: { revalidate: 3600 },
      }),
    ]);

    const userJson = userRes.ok
      ? ((await userRes.json()) as { public_repos?: number; bio?: string | null; followers?: number })
      : null;

    const reposJson = reposRes.ok
      ? ((await reposRes.json()) as Array<{
          name: string;
          stargazers_count: number;
          language: string | null;
          pushed_at: string;
          html_url: string;
        }>)
      : [];

    const prsJson = prsRes.ok ? ((await prsRes.json()) as { total_count?: number }) : null;

    const distinctLanguages = new Set(
      reposJson.map((r) => r.language).filter((l): l is string => Boolean(l))
    );

    const featuredNames = ['ResQ', 'VYOM', 'trainblock'];
    const featured = featuredNames.map((name) => {
      const found = reposJson.find((r) => r.name.toLowerCase() === name.toLowerCase());
      return found
        ? {
            name: found.name,
            stars: found.stargazers_count,
            language: found.language,
            pushedAt: found.pushed_at,
            url: found.html_url,
          }
        : FALLBACK_REPOS.find((r) => r.name === name)!;
    });

    const isLive = userRes.ok && reposRes.ok;

    return NextResponse.json({
      source: isLive ? 'github-live' : 'fallback',
      bio:
        userJson?.bio ||
        'Building resilient backend systems, ACID ledgers, and applied AI/ML pipelines.',
      publicRepos: userJson?.public_repos ?? (reposJson.length || 18),
      pullRequests: prsJson?.total_count ?? 6,
      languagesCount: distinctLanguages.size || 6,
      languages: Array.from(distinctLanguages),
      featured,
    });
  } catch {
    return NextResponse.json({
      source: 'fallback',
      bio: 'Building resilient backend systems, ACID ledgers, and applied AI/ML pipelines.',
      publicRepos: 18,
      pullRequests: 6,
      languagesCount: 6,
      languages: ['Python', 'Java', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
      featured: FALLBACK_REPOS,
    });
  }
}
