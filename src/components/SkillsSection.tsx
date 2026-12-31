import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/profile';
import { SectionHeading } from './SectionHeading';

export function SkillsSection() {
  return (
    <section id="skills" className="relative z-20 py-24 sm:py-32 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-12">
        <SectionHeading
          act="ACT 04"
          label="Skill Constellation"
          title="Categorized by how I actually learned them."
          subtitle="Separating hands-on primary-doc fundamentals from concepts explored while directing AI-assisted prototypes — no arbitrary percentage bars."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card vn-frame rounded-3xl p-6 sm:p-7 flex flex-col gap-5 hover:border-[var(--border-strong)]"
            >
              <div className="space-y-2">
                <span className="inline-block rounded-full border border-[var(--border-hairline)] bg-[var(--accent-primary-soft)] px-2.5 py-0.5 text-[11px] font-mono-tech text-[var(--accent-primary-text)]">
                  {group.badge}
                </span>
                <h3 className="font-display text-2xl font-medium text-[var(--ink-primary)]">
                  {group.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--ink-muted)]">{group.subtitle}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-glass-subtle)] px-3 py-1.5 text-xs text-[var(--ink-secondary)] leading-snug"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
