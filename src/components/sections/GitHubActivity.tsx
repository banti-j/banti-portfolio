// src/components/sections/GitHubActivity.tsx
import { motion } from 'framer-motion';
import { Github, Star, GitFork, ExternalLink, Clock, AlertCircle, Loader2 } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { useGitHub } from '../../hooks/useGitHub';
import { profile } from '../../data/profile';

function RepoCard({ repo }: { repo: ReturnType<typeof useGitHub>['repos'][0] }) {
  const languageColors: Record<string, string> = {
    Python: '#3776AB',
    JavaScript: '#F7DF1E',
    TypeScript: '#3178C6',
    Java: '#ED8B00',
    'Jupyter Notebook': '#DA5B0B',
    CSS: '#1572B6',
    HTML: '#E34F26',
    MATLAB: '#0076A8',
    Go: '#00ADD8',
    Shell: '#89E051',
  };

  const color = repo.language ? (languageColors[repo.language] || '#38BDF8') : '#38BDF8';

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="p-4 rounded-xl flex flex-col gap-3 h-full"
      style={{
        background: 'var(--color-card)',
        border: '1px solid var(--color-border)',
        transition: 'all 0.3s ease',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(56,189,248,0.3)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 25px rgba(56,189,248,0.1)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border)';
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Github size={15} style={{ color: 'var(--color-text-secondary)', flexShrink: 0 }} />
          <h3
            className="text-sm font-semibold truncate"
            style={{ color: '#38BDF8' }}
          >
            {repo.name}
          </h3>
        </div>
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0"
          aria-label={`Open ${repo.name} on GitHub`}
        >
          <ExternalLink size={13} style={{ color: 'var(--color-text-muted)' }} />
        </a>
      </div>

      {/* Description */}
      <p
        className="text-xs leading-relaxed flex-1"
        style={{ color: 'var(--color-text-secondary)' }}
      >
        {repo.description || 'No description available.'}
      </p>

      {/* Meta */}
      <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--color-text-muted)' }}>
        {repo.language && (
          <div className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: color }}
            />
            <span>{repo.language}</span>
          </div>
        )}
        <div className="flex items-center gap-1">
          <Star size={11} />
          <span>{repo.stargazers_count}</span>
        </div>
        <div className="flex items-center gap-1">
          <GitFork size={11} />
          <span>{repo.forks_count}</span>
        </div>
        <div className="flex items-center gap-1 ml-auto">
          <Clock size={11} />
          <span>{new Date(repo.updated_at).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
        </div>
      </div>
    </motion.article>
  );
}

export default function GitHubActivity() {
  const { user, repos, loading, error, rateLimit } = useGitHub();

  return (
    <section
      id="github"
      className="section-padding"
      style={{ background: 'var(--color-bg)' }}
      aria-label="GitHub Activity"
    >
      <div className="section-container">
        <SectionHeading
          title="GitHub Activity"
          subtitle={`Explore my open-source projects and contributions on GitHub — @${profile.contact.githubUsername}`}
          tag="Open Source"
        />

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-sm mx-auto mb-10 p-5 rounded-2xl text-center"
          style={{
            background: 'var(--color-card)',
            border: '1px solid rgba(56,189,248,0.2)',
          }}
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3 text-2xl font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #38BDF8, #8B5CF6)' }}
          >
            BJ
          </div>
          <h3 className="font-bold font-heading" style={{ color: 'var(--color-text)' }}>
            {user?.name || profile.name}
          </h3>
          <p className="text-sm mb-4" style={{ color: '#38BDF8' }}>
            @{profile.contact.githubUsername}
          </p>
          {user && (
            <div className="flex justify-center gap-6 mb-4">
              <div className="text-center">
                <span className="block font-bold font-mono" style={{ color: 'var(--color-text)' }}>
                  {user.public_repos}
                </span>
                <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Repos</span>
              </div>
              <div className="text-center">
                <span className="block font-bold font-mono" style={{ color: 'var(--color-text)' }}>
                  {user.followers}
                </span>
                <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Followers</span>
              </div>
              <div className="text-center">
                <span className="block font-bold font-mono" style={{ color: 'var(--color-text)' }}>
                  {user.following}
                </span>
                <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Following</span>
              </div>
            </div>
          )}
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium transition-all duration-200"
            style={{ color: '#38BDF8' }}
          >
            <Github size={15} />
            View GitHub Profile
            <ExternalLink size={12} />
          </a>
        </motion.div>

        {/* Loading state */}
        {loading && (
          <div className="flex justify-center py-16">
            <div className="flex items-center gap-3" style={{ color: 'var(--color-text-secondary)' }}>
              <Loader2 size={20} className="animate-spin" />
              <span>Loading repositories...</span>
            </div>
          </div>
        )}

        {/* Rate limit notice */}
        {rateLimit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 p-4 rounded-xl text-center text-sm flex items-center justify-center gap-2"
            style={{
              background: 'rgba(245,158,11,0.08)',
              border: '1px solid rgba(245,158,11,0.2)',
              color: '#F59E0B',
            }}
            role="status"
          >
            <AlertCircle size={16} />
            GitHub API rate limit reached. Showing static data.
          </motion.div>
        )}

        {/* Error state */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 p-4 rounded-xl text-center text-sm"
            style={{
              background: 'rgba(239,68,68,0.08)',
              border: '1px solid rgba(239,68,68,0.2)',
              color: '#EF4444',
            }}
            role="alert"
          >
            Unable to load GitHub data. <a href={profile.contact.github} target="_blank" rel="noopener noreferrer" className="underline">Visit GitHub directly →</a>
          </motion.div>
        )}

        {/* Repos grid */}
        {!loading && repos.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {repos.slice(0, 12).map((repo, i) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <RepoCard repo={repo} />
              </motion.div>
            ))}
          </div>
        )}

        {/* Fallback when no API data */}
        {!loading && !error && repos.length === 0 && !rateLimit && (
          <div className="text-center py-8">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white transition-all duration-200"
              style={{ background: 'linear-gradient(135deg, #38BDF8, #8B5CF6)' }}
            >
              <Github size={18} />
              View All Repositories on GitHub
            </a>
          </div>
        )}

        {/* Contribution note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 p-4 rounded-xl text-center text-sm"
          style={{
            background: 'rgba(56,189,248,0.04)',
            border: '1px solid rgba(56,189,248,0.1)',
            color: 'var(--color-text-secondary)',
          }}
        >
          📊 For full contribution history and activity graphs, visit{' '}
          <a
            href={`https://github.com/${profile.contact.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: '#38BDF8' }}
          >
            github.com/{profile.contact.githubUsername}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
