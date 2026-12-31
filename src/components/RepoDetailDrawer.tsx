import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, GitCommitHorizontal, X } from 'lucide-react';
import { LearningRepo } from '../data/profile';

interface RepoDetailDrawerProps {
  repo: LearningRepo | null;
  onClose: () => void;
}

export function RepoDetailDrawer({ repo, onClose }: RepoDetailDrawerProps) {
  useEffect(() => {
    if (!repo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [repo, onClose]);

  return createPortal(
    <AnimatePresence>
      {repo && (
        <div
          className="fixed inset-0 z-[100] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="repo-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0b1120]/45 backdrop-blur-sm"
          />

          {/* Slide-over panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 h-full w-full max-w-lg glass-card-strong border-l border-[var(--border-strong)] p-6 sm:p-8 overflow-y-auto flex flex-col justify-between gap-8"
          >
            <div className="space-y-6">
              {/* Top bar */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[var(--accent-primary-text)]">
                    <span className="h-2 w-2 rounded-full bg-[var(--accent-orb)] orb-glow" />
                    {repo.source}
                  </span>
                  <h3
                    id="repo-drawer-title"
                    className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]"
                  >
                    {repo.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close repository details"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Meta pills */}
              <div className="flex flex-wrap gap-2 text-xs font-mono-tech">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary-soft)] px-3 py-1 text-[var(--ink-primary)] border border-[var(--border-hairline)]">
                  <GitCommitHorizontal className="h-3.5 w-3.5 text-[var(--accent-primary-text)]" />
                  {repo.commits} commits
                </span>
                <span className="rounded-full bg-[var(--accent-secondary-soft)] px-3 py-1 text-[var(--ink-secondary)] border border-[var(--border-hairline)]">
                  {repo.language}
                </span>
                <span className="rounded-full px-3 py-1 text-[var(--ink-muted)] border border-[var(--border-hairline)]">
                  {repo.status}
                </span>
              </div>

              {/* Summary */}
              <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                {repo.summary}
              </p>

              {/* Highlights */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  Approach & Notes
                </h4>
                <ul className="space-y-2">
                  {repo.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)] leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[var(--accent-primary-text)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Topics Checklist */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  Topics Documented ({repo.topics.length})
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {repo.topics.map((topic) => (
                    <div
                      key={topic}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-glass-subtle)] px-3 py-2 text-xs text-[var(--ink-primary)]"
                    >
                      {topic}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                Press Esc to close
              </button>
              <a
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold bg-[var(--accent-primary)] hover:brightness-105 transition-all"
                style={{ color: 'var(--accent-primary-ink)' }}
              >
                View on GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
