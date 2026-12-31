import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { playChime, playDangoArpeggio } from '../utils/chime';
import { SectionHeading } from './SectionHeading';

interface ContactFooterProps {
  soundEnabled: boolean;
}

export function ContactFooter({ soundEnabled }: ContactFooterProps) {
  const [toast, setToast] = useState<string | null>(null);
  const [dangoClicks, setDangoClicks] = useState(0);
  const [dangoBounce, setDangoBounce] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const copyValue = async (value: string, label: string) => {
    playChime(soundEnabled, 3);
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${label} copied to clipboard`);
    } catch {
      showToast(value);
    }
  };

  const handleDangoClick = () => {
    setDangoClicks((c) => c + 1);
    setDangoBounce(true);
    playDangoArpeggio(soundEnabled);
    window.setTimeout(() => setDangoBounce(false), 680);
  };

  return (
    <footer id="contact" className="relative z-20 pt-24 pb-12 px-5 sm:px-8 overflow-hidden">
      {/* Subtle twilight horizon fade arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto mb-12 h-px max-w-5xl bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent"
      />

      <div className="mx-auto max-w-4xl space-y-10 text-center">
        <SectionHeading
          act="EPILOGUE"
          label="Let's Connect"
          title="Always glad to talk systems, docs, and ideas."
          subtitle="Whether it's low-level C notes, JavaScript runtime quirks, or feedback on how I'm learning — feel free to say hello."
          align="center"
        />

        {/* Primary Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="glass-card vn-frame rounded-3xl p-6 sm:p-10 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              onClick={() => playChime(soundEnabled, 1)}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold bg-[var(--accent-primary)] hover:brightness-105 transition-all"
              style={{
                color: 'var(--accent-primary-ink)',
                boxShadow: '0 10px 26px -12px var(--accent-primary)',
              }}
            >
              <Mail className="h-4 w-4" />
              {PROFILE.email}
            </a>

            <button
              type="button"
              onClick={() => copyValue(PROFILE.email, 'Email')}
              className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-mono-tech glass-card text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-all cursor-pointer"
              aria-label="Copy email address"
            >
              <Copy className="h-3.5 w-3.5" />
              Copy
            </button>

            {PROFILE.showPhonePublicly && (
              <button
                type="button"
                onClick={() => copyValue(PROFILE.phone, 'Phone')}
                className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-mono-tech glass-card text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-all cursor-pointer"
              >
                <Phone className="h-3.5 w-3.5" />
                {PROFILE.phone}
              </button>
            )}
          </div>

          {/* Social links */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-sm">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)] hover:text-[var(--accent-primary-text)] transition-colors"
            >
              <Github className="h-4 w-4" />
              github.com/{PROFILE.githubHandle}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>
            <span className="opacity-30">·</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)] hover:text-[var(--accent-primary-text)] transition-colors"
            >
              <Linkedin className="h-4 w-4" />
              linkedin.com/in/jatinkr-tech
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>
          </div>
        </motion.div>

        {/* Minimalist Dango Trio Easter Egg + Footer Note */}
        <div className="pt-8 flex flex-col items-center gap-3">
          <motion.button
            type="button"
            onClick={handleDangoClick}
            animate={
              dangoBounce
                ? { y: [0, -10, 0, -5, 0], scale: [1, 1.04, 0.98, 1.02, 1] }
                : { y: 0, scale: 1 }
            }
            transition={{ duration: 0.62, ease: 'easeInOut' }}
            title="A quiet tribute to the big dango family — click me"
            aria-label="Click the minimalist dango trio Easter egg"
            className="group cursor-pointer rounded-full p-2 focus-visible:outline-2"
          >
            <svg width="96" height="42" viewBox="0 0 96 42" fill="none" aria-hidden="true">
              {/* Soft ground shadow */}
              <ellipse cx="48" cy="36" rx="34" ry="3.5" fill="var(--ink-muted)" opacity="0.14" />
              {/* Left sakura dango */}
              <path
                d="M12,33 C12,21 21,15 29,15 C37,15 44,21 44,33 Z"
                fill="#EBB3C4"
                stroke="var(--ink-primary)"
                strokeOpacity="0.18"
                strokeWidth="1"
              />
              <line x1="23" y1="25.5" x2="23" y2="28" stroke="#5A4550" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="31" y1="25.5" x2="31" y2="28" stroke="#5A4550" strokeWidth="1.5" strokeLinecap="round" />

              {/* Center cream dango (slightly taller) */}
              <path
                d="M32,34 C32,16 41,9 49,9 C57,9 66,16 66,34 Z"
                fill="#F7F1E5"
                stroke="var(--ink-primary)"
                strokeOpacity="0.18"
                strokeWidth="1"
              />
              <line x1="44" y1="22.5" x2="44" y2="25.5" stroke="#5A4E48" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="53" y1="22.5" x2="53" y2="25.5" stroke="#5A4E48" strokeWidth="1.6" strokeLinecap="round" />

              {/* Right sky dango */}
              <path
                d="M54,33 C54,21 61,15 69,15 C77,15 84,21 84,33 Z"
                fill="#B8D4E8"
                stroke="var(--ink-primary)"
                strokeOpacity="0.18"
                strokeWidth="1"
              />
              <line x1="65" y1="25.5" x2="65" y2="28" stroke="#3E5060" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="73" y1="25.5" x2="73" y2="28" stroke="#3E5060" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </motion.button>

          <AnimatePresence>
            {dangoClicks > 0 && (
              <motion.p
                key={dangoClicks}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-[11px] font-mono-tech text-[var(--accent-primary-text)]"
              >
                {dangoClicks === 1
                  ? 'Dango, dango, dango, daikazoku ♪'
                  : dangoClicks >= 3
                    ? `You gathered ${dangoClicks} light orbs of patience.`
                    : 'A warm breeze drifts up the hill.'}
              </motion.p>
            )}
          </AnimatePresence>

          <p className="text-xs text-[var(--ink-muted)]">
            Designed & crafted with quiet care for{' '}
            <span className="font-medium text-[var(--ink-secondary)]">{PROFILE.name}</span> ·{' '}
            <span>{PROFILE.location}</span>
          </p>
        </div>
      </div>

      {/* Copy toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="fixed bottom-6 right-6 z-50 glass-card-strong rounded-full px-4 py-2.5 flex items-center gap-2 text-xs font-medium text-[var(--ink-primary)] border border-[var(--border-strong)]"
            role="status"
            aria-live="polite"
          >
            <Check className="h-3.5 w-3.5 text-[var(--accent-primary-text)]" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
