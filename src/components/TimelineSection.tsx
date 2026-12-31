import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TIMELINE } from '../data/profile';
import { SectionHeading } from './SectionHeading';

export function TimelineSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="journey" className="relative z-20 py-24 sm:py-32 px-5 sm:px-8">
      <div className="mx-auto max-w-4xl space-y-14">
        <SectionHeading
          act="ACT 05"
          label="Chapters & Education"
          title="Steps along the hill so far."
          subtitle="From Patna classrooms to studying systems documentation publicly in Bhubaneswar."
          align="center"
        />

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Background quiet stem */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-px bg-[var(--border-hairline)]"
          />

          {/* Scroll-lit luminous Light Orb stem */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale, transformOrigin: 'top' }}
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[2px] rounded-full bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-orb)] to-[var(--accent-secondary)]"
          />

          <div className="space-y-8">
            {TIMELINE.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Node orb */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[27px] sm:-left-[39px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[var(--bg-sky-mid)] ${
                    item.highlight ? 'bg-[var(--accent-orb)] orb-glow' : 'bg-[var(--accent-primary)]'
                  }`}
                />

                <div className="glass-card rounded-3xl p-5 sm:p-7 space-y-2.5 hover:border-[var(--border-strong)]">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech">
                    <span className="text-[var(--accent-primary-text)]">{item.period}</span>
                    <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--surface-glass-subtle)] px-2.5 py-0.5 text-[11px] text-[var(--ink-muted)]">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-medium text-[var(--ink-primary)]">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm font-medium text-[var(--ink-secondary)]">
                    {item.institution}{' '}
                    <span className="text-[var(--ink-muted)] font-normal">· {item.location}</span>
                  </p>

                  <p className="text-sm leading-relaxed text-[var(--ink-muted)] pt-1">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
