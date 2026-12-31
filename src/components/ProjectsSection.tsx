import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Cpu, LayoutDashboard, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { AUTOPILOT_PROJECT, OTHER_REPOS, ArchitecturePackage } from '../data/profile';
import { playChime } from '../utils/chime';
import { SectionHeading } from './SectionHeading';

interface ProjectsSectionProps {
  soundEnabled: boolean;
}

const PKG_ICONS: Record<ArchitecturePackage['id'], typeof Layers> = {
  core: Layers,
  ui: LayoutDashboard,
  'native-win32': Cpu,
};

export function ProjectsSection({ soundEnabled }: ProjectsSectionProps) {
  const [activePkgId, setActivePkgId] = useState<ArchitecturePackage['id']>('core');
  const activePkg =
    AUTOPILOT_PROJECT.packages.find((p) => p.id === activePkgId) ?? AUTOPILOT_PROJECT.packages[0];

  return (
    <section id="projects" className="relative z-20 py-24 sm:py-32 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-12">
        <SectionHeading
          act="ACT 03"
          label="Featured Craft"
          title="Exploring systems architecture in the open."
          subtitle="High-level system ideas designed with strict safety boundaries and honest authorship."
        />

        {/* Hero Bento Card: Autopilot-Bot (v2) */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card-strong vn-frame rounded-3xl p-6 sm:p-10 space-y-8"
        >
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[var(--accent-primary-text)]">
                <span>{AUTOPILOT_PROJECT.year}</span>
                <span className="opacity-45">·</span>
                <span>{AUTOPILOT_PROJECT.subtitle}</span>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink-primary)]">
                {AUTOPILOT_PROJECT.title}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                {AUTOPILOT_PROJECT.whatItDoes}
              </p>
            </div>

            <a
              href={AUTOPILOT_PROJECT.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-full glass-card px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-all"
            >
              View Repository
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Honest Authorship Callout */}
          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--accent-primary-soft)] px-5 py-4 flex items-start gap-3">
            <Sparkles className="h-4 w-4 shrink-0 mt-0.5 text-[var(--accent-primary-text)]" />
            <div className="space-y-0.5 text-xs sm:text-sm">
              <span className="font-semibold text-[var(--ink-primary)]">
                {AUTOPILOT_PROJECT.authorshipTitle}:{' '}
              </span>
              <span className="text-[var(--ink-secondary)]">{AUTOPILOT_PROJECT.authorshipNote}</span>
            </div>
          </div>

          {/* Interactive 3-Package Architecture Explorer */}
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Package selector nodes */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[var(--ink-muted)] px-1">
                Workspace Architecture (select a package)
              </p>
              {AUTOPILOT_PROJECT.packages.map((pkg, idx) => {
                const Icon = PKG_ICONS[pkg.id];
                const isSelected = pkg.id === activePkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => {
                      playChime(soundEnabled, idx + 2);
                      setActivePkgId(pkg.id);
                    }}
                    className={`relative text-left rounded-2xl p-4 border transition-all cursor-pointer flex items-center gap-3.5 ${
                      isSelected
                        ? 'bg-[var(--surface-glass-strong)] border-[var(--accent-primary)] shadow-sm'
                        : 'bg-[var(--surface-glass-subtle)] border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        isSelected
                          ? 'bg-[var(--accent-primary-soft)] border-[var(--accent-primary)] text-[var(--accent-primary-text)]'
                          : 'border-[var(--border-hairline)] text-[var(--ink-muted)]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-tech text-sm font-semibold text-[var(--ink-primary)]">
                          packages/{pkg.label}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--ink-muted)] truncate">{pkg.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Package Detail Pane */}
            <div className="lg:col-span-7 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-glass-subtle)] p-6 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePkg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-2xl font-medium text-[var(--ink-primary)]">
                      {activePkg.label} — {activePkg.subtitle}
                    </h4>
                    <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--surface-glass)] px-3 py-1 text-[11px] font-mono-tech text-[var(--accent-primary-text)]">
                      {activePkg.language}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {activePkg.description}
                  </p>
                  <ul className="space-y-2 pt-1">
                    {activePkg.responsibilities.map((r) => (
                      <li
                        key={r}
                        className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[var(--accent-primary-text)]" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-1.5 pt-5 mt-5 border-t border-[var(--border-hairline)]">
                {AUTOPILOT_PROJECT.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[var(--border-hairline)] bg-[var(--surface-glass)] px-2.5 py-1 text-[11px] font-mono-tech text-[var(--ink-muted)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Safety Guardrails Strip */}
          <div className="pt-2 space-y-3">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-primary-text)]" />
              Safety Boundaries & Guardrails
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {AUTOPILOT_PROJECT.guardrails.map((g) => (
                <div
                  key={g.label}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-glass)] px-4 py-3 space-y-0.5"
                >
                  <p className="text-xs font-semibold text-[var(--ink-primary)]">{g.label}</p>
                  <p className="text-[11px] text-[var(--ink-muted)]">{g.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Other Public Repositories */}
        <div className="grid md:grid-cols-2 gap-6">
          {OTHER_REPOS.map((repo, idx) => (
            <motion.a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="group glass-card rounded-3xl p-6 flex flex-col justify-between gap-4 hover:border-[var(--border-strong)]"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-mono-tech text-[var(--accent-primary-text)]">
                    {repo.meta}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <h3 className="font-display text-2xl font-medium text-[var(--ink-primary)]">
                  {repo.name}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                  {repo.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {repo.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--border-hairline)] bg-[var(--surface-glass-subtle)] px-2.5 py-1 text-[11px] font-mono-tech text-[var(--ink-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
