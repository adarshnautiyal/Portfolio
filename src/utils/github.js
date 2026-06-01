const githubUsername = import.meta.env.VITE_GITHUB_USERNAME || 'adarshnautiyal';
const token = import.meta.env.VITE_GITHUB_TOKEN;
const headers = token ? { Authorization: `Bearer ${token}` } : {};

export async function fetchGitHubRepos() {
  const response = await fetch(`https://api.github.com/users/${githubUsername}/repos?per_page=100&sort=updated`, {
    headers,
  });
  if (!response.ok) {
    throw new Error('Unable to fetch GitHub repositories');
  }
  const repos = await response.json();
  return repos
    .filter((repo) => !repo.fork)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description || 'Modern AI / web project with clean architecture.',
      language: repo.language || 'JavaScript',
      stars: repo.stargazers_count,
      updatedAt: repo.updated_at,
      url: repo.html_url,
      homepage: repo.homepage,
      topics: repo.topics || [],
    }));
}

export async function fetchGitHubProfile() {
  const response = await fetch(`https://api.github.com/users/${githubUsername}`, {
    headers,
  });
  if (!response.ok) {
    throw new Error('Unable to fetch GitHub profile');
  }
  return response.json();
}
