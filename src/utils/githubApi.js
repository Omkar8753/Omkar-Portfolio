// Fetches PUBLIC GitHub data only. No token needed (60 requests/hour per visitor IP).
const API = 'https://api.github.com';

async function getJson(url, signal) {
  const res = await fetch(url, { signal, headers: { Accept: 'application/vnd.github+json' } });
  if (res.status === 404) throw new Error('NOT_FOUND');
  if (res.status === 403 || res.status === 429) throw new Error('RATE_LIMIT');
  if (!res.ok) throw new Error('REQUEST_FAILED');
  return res.json();
}

export async function fetchGitHubData(username, signal) {
  const [user, repos] = await Promise.all([
    getJson(`${API}/users/${encodeURIComponent(username)}`, signal),
    getJson(`${API}/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`, signal),
  ]);

  const ownRepos = repos.filter((r) => !r.fork);
  const languageCounts = {};
  ownRepos.forEach((r) => {
    if (r.language) languageCounts[r.language] = (languageCounts[r.language] || 0) + 1;
  });
  const total = Object.values(languageCounts).reduce((a, b) => a + b, 0);
  const topLanguages = Object.entries(languageCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({ name, count, percent: Math.round((count / total) * 100) }));

  const featured = [...ownRepos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, 6);

  return { user, repos: featured, topLanguages };
}

export function describeGitHubError(error) {
  switch (error?.message) {
    case 'NOT_FOUND':
      return 'This GitHub username was not found. Check the spelling in src/data/profile.js.';
    case 'RATE_LIMIT':
      return 'GitHub limits anonymous requests. Try again in a few minutes.';
    default:
      return 'GitHub data could not be loaded. Check your connection and try again.';
  }
}
