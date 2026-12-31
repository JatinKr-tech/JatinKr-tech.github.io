import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, GitCommitHorizontal, Sparkles } from 'lucide-react';
import { LEARNING_REPOS, LearningRepo } from '../data/profile';
import { LiveRepoMeta } from '../hooks/useGitHubStats';
import { playChime } from '../utils/chime';
import { SectionHeading } from './SectionHeading';
import { RepoDetailDrawer } from './RepoDetailDrawer';

interface LearningOrbsSectionProps {
  soundEnabled: boolean;
  liveRepos: Record<string, LiveRepoMeta>;
}

const ORB_STYLES: Record<string, string> = {
  sakura:
    'radial-gradient(circle at 35% 32%, #FFF9F8 0%, #E7A4B8 46%, rgba(201, 104, 134, 0.35) 100%)',
  sky: 'radial-gradient(circle at 35% 32%, #F5FBFF 0%, #9CC5E3 46%, rgba(78, 115, 150, 0.35) 100%)',
  gold: 'radial-gradient(circle at 35% 32%, #FFFDF2 0%, #F0CA7A 48%, rgba(212, 150, 63, 0.35) 100%)',
};

const ORB_SHADOWS: Record<string, string> = {
  sakura: '0 0 28px rgba(226, 143, 167, 0.5)',
  sky: '0 0 28px rgba(131, 184, 219, 0.5)',
  gold: '0 0 28px rgba(240, 198, 116, 0.52)',
};

export function LearningOrbsSection({ soundEnabled, liveRepos }: LearningOrbsSectionProps) {
  const [selectedRepo, setSelectedRepo] = useState<LearningRepo | null>(null);

  return (
    <section id="learning" className="relative z-20 py-24 sm:py-32 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeading
            act="ACT 02"
            label="The Light Orbs"
            title="Documentation-driven systems learning."
            subtitle="Each pinned repository represents a primary technical source studied carefully and distilled into structured public notes. Select an orb to inspect the syllabus."
          />
          <span className="inline-flex items-center gap-2 self-start md:self-auto rounded-full glass-card px-4 py-1.5 text-xs font-mono-tech text-[var(--ink-secondary)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-primary-text)]" />
            174 commits · 3 pinned repos
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {LEARNING_REPOS.map((repo, idx) => {
            const liveMeta = liveRepos[repo.name.toLowerCase()];
            return (
              <motion.button
                key={repo.id}
                type="button"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.09, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                onClick={() => {
                  playChime(soundEnabled, idx + 1);
                  setSelectedRepo(repo);
                }}
                className="group relative text-left glass-card vn-frame rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 cursor-pointer hover:border-[var(--border-strong)]"
              >
                <div className="space-y-5">
                  {/* Luminous Orb Icon + Status */}
                  <div className="flex items-center justify-between gap-3">
                    <motion.div
                      animate={{ y: [0, -3.5, 0] }}
                      transition={{
                        duration: 3.8 + idx * 0.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="h-11 w-11 rounded-full shrink-0"
                      style={{
                        background: ORB_STYLES[repo.orbHue],
                        boxShadow: ORB_SHADOWS[repo.orbHue],
                      }}
                    />
                    <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--surface-glass-subtle)] px-2.5 py-1 text-[11px] font-mono-tech text-[var(--ink-muted)]">
                      {repo.language}
                    </span>
                  </div>

                  {/* Repo Title & Source */}
                  <div className="space-y-1.5">
                    <p className="text-xs font-mono-tech text-[var(--accent-primary-text)]">
                      {repo.source}
                    </p>
                    <h3 className="font-display text-2xl font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-primary-text)] transition-colors">
                      {repo.name}
                    </h3>
                  </div>

                  {/* Summary */}
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{repo.summary}</p>
                </div>

                {/* Footer stats */}
                <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-mono-tech text-[var(--ink-secondary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <GitCommitHorizontal className="h-3.5 w-3.5 text-[var(--accent-primary-text)]" />
                    {repo.commits} commits
                    {liveMeta && liveMeta.stargazers_count > 0
                      ? ` · ${liveMeta.stargazers_count}★`
                      : ''}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--accent-primary-text)] group-hover:translate-x-0.5 transition-transform">
                    Notes
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <RepoDetailDrawer repo={selectedRepo} onClose={() => setSelectedRepo(null)} />
    </section>
  );
}
