import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, Code2, FolderGit2, GitFork, Github, Star } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import './GitHubSection.css';

const FEATURED_REPO_NAMES = [
  'AI-Resume-Analyzer',
  'GreenNest',
  'IronPulse_Fitness',
  'Flowera',
];

const LANGUAGE_COLORS = {
  JavaScript: '#F7DF1E',
  Python: '#3776AB',
  HTML: '#E34F26',
  CSS: '#1572B6',
  TypeScript: '#3178C6',
};

export function GitHubSection() {
  const { reduced } = useReducedMotionSafe();
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [errorMsg, setErrorMsg] = useState('');
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function loadGitHub() {
      try {
        setStatus('loading');
        const username = PROFILE.socials.githubUsername;
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, { signal: controller.signal }),
          fetch(`https://api.github.com/users/${username}/repos?per_page=30&sort=updated`, {
            signal: controller.signal,
          }),
        ]);

        if (!uRes.ok || !rRes.ok) {
          throw new Error(
            uRes.status === 403 || rRes.status === 403
              ? 'GitHub public API rate limit reached. Visit profile directly below.'
              : 'Unable to fetch live GitHub statistics right now.'
          );
        }

        const [uJson, rJson] = await Promise.all([uRes.json(), rRes.json()]);
        if (!active) return;

        setUserData(uJson);
        setRepos(Array.isArray(rJson) ? rJson : []);
        setStatus('ready');
      } catch (err) {
        if (!active || err.name === 'AbortError') return;
        setErrorMsg(err.message || 'Could not reach GitHub API.');
        setStatus('error');
      }
    }

    loadGitHub();
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  // Compute real language breakdown strictly from fetched repos
  const languageCounts = repos.reduce((acc, repo) => {
    if (repo.language) {
      acc[repo.language] = (acc[repo.language] || 0) + 1;
    }
    return acc;
  }, {});

  const totalTaggedRepos = Object.values(languageCounts).reduce((a, b) => a + b, 0);
  const sortedLanguages = Object.entries(languageCounts).sort((a, b) => b[1] - a[1]);

  const featuredRepos = FEATURED_REPO_NAMES.map((name) =>
    repos.find((r) => r.name.toLowerCase() === name.toLowerCase())
  ).filter(Boolean);

  const displayedRepos =
    featuredRepos.length > 0 ? featuredRepos : repos.slice(0, 4);

  return (
    <section id="github" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={reduced ? false : { opacity: 0, y: 22 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">05 / OPEN SOURCE</span>
          <h2 className="section-title">Building, learning, and shipping.</h2>
          <p className="section-subtitle">
            Live public repositories and language footprint fetched directly from the GitHub
            REST API.
          </p>
        </motion.div>

        {status === 'loading' && (
          <div className="github-skeleton bento-card" aria-busy="true">
            <span className="font-mono">Fetching live GitHub profile for @{PROFILE.socials.githubUsername}…</span>
          </div>
        )}

        {status === 'error' && (
          <div className="github-fallback bento-card">
            <div className="github-error-row">
              <AlertCircle size={20} className="gh-err-icon" aria-hidden="true" />
              <div>
                <h3 className="gh-fallback-title">Live GitHub API Unavailable</h3>
                <p className="gh-fallback-copy">{errorMsg}</p>
              </div>
            </div>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Github size={17} aria-hidden="true" />
              <span>View GitHub Profile (@{PROFILE.socials.githubUsername})</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        )}

        {status === 'ready' && userData && (
          <div className="github-bento">
            {/* Profile Summary Card */}
            <motion.article
              className="bento-card gh-profile-card"
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55 }}
            >
              <div className="gh-user-row">
                {userData.avatar_url && (
                  <img
                    src={userData.avatar_url}
                    alt={`${PROFILE.name} GitHub avatar`}
                    className="gh-avatar"
                    width={64}
                    height={64}
                    loading="lazy"
                  />
                )}
                <div>
                  <h3 className="gh-display-name">{userData.name || PROFILE.name}</h3>
                  <p className="gh-handle font-mono">@{userData.login}</p>
                </div>
              </div>

              <div className="gh-stats-grid">
                <div className="gh-stat">
                  <span className="gh-stat-val font-display">{userData.public_repos}</span>
                  <span className="gh-stat-label font-mono">Public Repos</span>
                </div>
                <div className="gh-stat">
                  <span className="gh-stat-val font-display">{userData.followers}</span>
                  <span className="gh-stat-label font-mono">Followers</span>
                </div>
                <div className="gh-stat">
                  <span className="gh-stat-val font-display">{userData.following}</span>
                  <span className="gh-stat-label font-mono">Following</span>
                </div>
              </div>

              {totalTaggedRepos > 0 && (
                <div className="gh-languages">
                  <div className="gh-lang-head font-mono">
                    <Code2 size={14} aria-hidden="true" />
                    <span>REPOSITORY LANGUAGES</span>
                  </div>
                  <div className="gh-lang-bar" aria-hidden="true">
                    {sortedLanguages.map(([lang, count]) => (
                      <span
                        key={lang}
                        style={{
                          width: `${(count / totalTaggedRepos) * 100}%`,
                          backgroundColor: LANGUAGE_COLORS[lang] || 'var(--accent)',
                        }}
                        title={`${lang}: ${count} repos`}
                      />
                    ))}
                  </div>
                  <ul className="gh-lang-legend">
                    {sortedLanguages.map(([lang, count]) => (
                      <li key={lang} className="font-mono">
                        <span
                          className="lang-dot"
                          style={{
                            backgroundColor: LANGUAGE_COLORS[lang] || 'var(--accent)',
                          }}
                        />
                        <span>
                          {lang} ({count})
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary gh-profile-btn"
              >
                <Github size={17} aria-hidden="true" />
                <span>View GitHub Profile</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </motion.article>

            {/* Featured Public Repositories Grid */}
            <div className="gh-repos-grid">
              {displayedRepos.map((repo, idx) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento-card gh-repo-card"
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                >
                  <div className="gh-repo-top">
                    <span className="gh-repo-icon">
                      <FolderGit2 size={17} aria-hidden="true" />
                    </span>
                    <ArrowUpRight size={16} className="gh-repo-arrow" aria-hidden="true" />
                  </div>

                  <h4 className="gh-repo-name">{repo.name}</h4>
                  <p className="gh-repo-desc">
                    {repo.description || 'Public source repository on GitHub.'}
                  </p>

                  <div className="gh-repo-meta font-mono">
                    {repo.language && (
                      <span className="gh-repo-lang">
                        <span
                          className="lang-dot"
                          style={{
                            backgroundColor:
                              LANGUAGE_COLORS[repo.language] || 'var(--accent)',
                          }}
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="gh-repo-metric">
                      <Star size={13} aria-hidden="true" />
                      {repo.stargazers_count}
                    </span>
                    <span className="gh-repo-metric">
                      <GitFork size={13} aria-hidden="true" />
                      {repo.forks_count}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
