import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BookOpen, Compass, GitCommitHorizontal } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const statsY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  const metrics = [
    {
      icon: GitCommitHorizontal,
      value: `${PROFILE.totalCommitsBase}`,
      unit: 'commits',
      caption: 'Documented study streak since May 2026',
    },
    {
      icon: BookOpen,
      value: '3',
      unit: 'primary docs',
      caption: 'Beej’s Guide, javascript.info & Node.js docs',
    },
    {
      icon: Compass,
      value: '2030',
      unit: 'expected',
      caption: 'B.Tech CSE at KIIT University, Bhubaneswar',
    },
  ];

  return (
    <section id="about" ref={ref} className="relative z-20 py-24 sm:py-32 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Editorial Bio */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              act="ACT 01"
              label="Philosophy"
              title="Understanding the ground beneath the abstraction."
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card vn-frame rounded-3xl p-6 sm:p-8 space-y-4"
            >
              <p className="text-[15px] sm:text-base leading-[1.8] text-[var(--ink-secondary)]">
                {PROFILE.summary}
              </p>
              <p className="text-[15px] sm:text-base leading-[1.8] text-[var(--ink-secondary)]">
                {PROFILE.summarySecond}
              </p>
              <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech text-[var(--ink-muted)]">
                <span>Primary-source first</span>
                <span>Zero fake progress bars</span>
                <span>Public notes on GitHub</span>
              </div>
            </motion.div>
          </div>

          {/* Parallax Metric Cards */}
          <motion.div style={{ y: statsY }} className="lg:col-span-5 grid gap-4">
            {metrics.map((m, idx) => {
              const Icon = m.icon;
              return (
                <motion.div
                  key={m.unit}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-card rounded-2xl p-5 sm:p-6 flex items-start gap-4 hover:border-[var(--border-strong)]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-primary-soft)] border border-[var(--border-hairline)] text-[var(--accent-primary-text)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-3xl font-semibold text-[var(--ink-primary)] leading-none">
                        {m.value}
                      </span>
                      <span className="text-xs font-mono-tech uppercase tracking-wider text-[var(--accent-primary-text)]">
                        {m.unit}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-snug">
                      {m.caption}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
