import { useCallback, useEffect, useState } from 'react';
import { FiGithub, FiStar, FiGitBranch, FiUsers } from 'react-icons/fi';
import { fetchGitHubData, describeGitHubError } from '../utils/githubApi.js';
import Section from './Section.jsx';

function Skeleton() {
  return (
    <div aria-hidden="true">
      <div className="skeleton skeleton--profile" />
      <div className="repo-grid">
        {[0, 1, 2].map((i) => (
          <div key={i} className="skeleton skeleton--card" />
        ))}
      </div>
    </div>
  );
}

export default function GitHubSection({ username }) {
  const [state, setState] = useState({ status: username ? 'loading' : 'idle', data: null, error: '' });
  const profileUrl = username ? `https://github.com/${username}` : '';

  const load = useCallback(() => {
    if (!username) return undefined;
    const controller = new AbortController();
    setState({ status: 'loading', data: null, error: '' });
    fetchGitHubData(username, controller.signal)
      .then((data) => setState({ status: 'ready', data, error: '' }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ status: 'error', data: null, error: describeGitHubError(err) });
      });
    return () => controller.abort();
  }, [username]);

  useEffect(() => load(), [load]);

  return (
    <Section id="github" title="GitHub" subtitle="Live data from my public GitHub profile." icon={FiGithub}>
      {state.status === 'idle' && (
        <div className="empty">
          <p>GitHub is not connected yet. Add your username as githubUsername in src/data/profile.js and this section will fill in automatically.</p>
        </div>
      )}

      {state.status === 'loading' && <Skeleton />}

      {state.status === 'error' && (
        <div className="empty" role="alert">
          <p>{state.error}</p>
          <div className="empty__actions">
            <button type="button" className="btn btn--outline btn--sm" onClick={load}>
              Try again
            </button>
            <a className="btn btn--primary btn--sm" href={profileUrl} target="_blank" rel="noopener noreferrer">
              Open GitHub profile
            </a>
          </div>
        </div>
      )}

      {state.status === 'ready' && (
        <>
          <div className="gh-profile">
            <img src={state.data.user.avatar_url} alt={`${state.data.user.login} avatar`} width="72" height="72" loading="lazy" />
            <div className="gh-profile__info">
              <h3>{state.data.user.name || state.data.user.login}</h3>
              {state.data.user.bio && <p>{state.data.user.bio}</p>}
              <a href={state.data.user.html_url} target="_blank" rel="noopener noreferrer">
                @{state.data.user.login}
              </a>
            </div>
            <dl className="gh-counts">
              <div>
                <dt>Repositories</dt>
                <dd>{state.data.user.public_repos}</dd>
              </div>
              <div>
                <dt>Followers</dt>
                <dd>{state.data.user.followers}</dd>
              </div>
              <div>
                <dt>Following</dt>
                <dd>{state.data.user.following}</dd>
              </div>
            </dl>
          </div>

          {state.data.topLanguages.length > 0 && (
            <div className="langs">
              <h3 className="mini-title">Top languages</h3>
              <div className="langs__bar" role="img" aria-label={state.data.topLanguages.map((l) => `${l.name} ${l.percent}%`).join(', ')}>
                {state.data.topLanguages.map((l, i) => (
                  <span key={l.name} style={{ width: `${l.percent}%` }} className={`langs__seg langs__seg--${i}`} />
                ))}
              </div>
              <ul className="langs__legend">
                {state.data.topLanguages.map((l, i) => (
                  <li key={l.name}>
                    <span className={`dot langs__seg--${i}`} aria-hidden="true" /> {l.name} {l.percent}%
                  </li>
                ))}
              </ul>
            </div>
          )}

          {state.data.repos.length > 0 ? (
            <div className="repo-grid">
              {state.data.repos.map((r) => (
                <a key={r.id} className="repo-card" href={r.html_url} target="_blank" rel="noopener noreferrer">
                  <h3>{r.name}</h3>
                  <p>{r.description || 'No description provided.'}</p>
                  <ul className="repo-card__meta">
                    {r.language && <li>{r.language}</li>}
                    <li>
                      <FiStar aria-label="Stars" /> {r.stargazers_count}
                    </li>
                    <li>
                      <FiGitBranch aria-label="Forks" /> {r.forks_count}
                    </li>
                  </ul>
                </a>
              ))}
            </div>
          ) : (
            <p className="empty">No public repositories yet.</p>
          )}

          <a className="btn btn--outline btn--sm gh-more" href={state.data.user.html_url} target="_blank" rel="noopener noreferrer">
            <FiUsers aria-hidden="true" /> View full profile
          </a>
        </>
      )}
    </Section>
  );
}
