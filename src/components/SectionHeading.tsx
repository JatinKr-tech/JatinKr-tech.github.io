import { motion } from 'framer-motion';

interface SectionHeadingProps {
  act: string;
  label: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  act,
  label,
  title,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`space-y-3 ${isCenter ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 text-xs font-mono-tech uppercase tracking-[0.2em] text-[var(--accent-primary-text)] ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-orb)] orb-glow" />
        <span>{act}</span>
        <span className="opacity-45">—</span>
        <span>{label}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-medium leading-[1.16] text-[var(--ink-primary)]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">{subtitle}</p>
      )}
    </motion.div>
  );
}
