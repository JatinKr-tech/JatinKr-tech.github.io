import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, MapPin, Sparkles } from 'lucide-react';
import { PORTRAIT_SRC, PROFILE } from '../data/profile';
import { ThemeMode } from '../hooks/useTheme';
import { playChime } from '../utils/chime';

interface HeroHillProps {
  theme: ThemeMode;
  soundEnabled: boolean;
  onNavigate: (selector: string) => void;
  liveRepoCount: number | null;
}

export function HeroHill({ theme, soundEnabled, onNavigate, liveRepoCount }: HeroHillProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Multi-plane parallax depth multipliers
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  const sunY = useTransform(smoothProgress, [0, 1], ['0%', '38%']);
  const farHillY = useTransform(smoothProgress, [0, 1], ['0%', '22%']);
  const midHillY = useTransform(smoothProgress, [0, 1], ['0%', '13%']);
  const nearHillY = useTransform(smoothProgress, [0, 1], ['0%', '6%']);
  const fgBlossomY = useTransform(smoothProgress, [0, 1], ['0%', '-18%']);
  const contentY = useTransform(smoothProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(smoothProgress, [0, 0.78], [1, 0]);

  // Subtle 3D tilt for the portrait frame
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const handleTiltMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 7 });
  };
  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-24 pb-20 sm:pt-28"
    >
      {/* Plane 0: Atmospheric Morning Sun / Twilight Moon Glow */}
      <motion.div
        style={{ y: sunY }}
        aria-hidden="true"
        className="pointer-events-none absolute top-[10%] right-[12%] sm:right-[18%] h-56 w-56 sm:h-80 sm:w-80 rounded-full blur-2xl"
      >
        <div
          className="h-full w-full rounded-full transition-all duration-700"
          style={{
            background: `radial-gradient(circle, var(--sun-core) 0%, var(--sun-halo) 42%, transparent 72%)`,
          }}
        />
      </motion.div>

      {/* Subtle stars in Illusionary World mode */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          theme === 'illusion' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <svg className="h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1200 700">
          {[
            [110, 90, 1.4],
            [260, 145, 1],
            [420, 72, 1.6],
            [590, 128, 1.1],
            [745, 64, 1.8],
            [890, 150, 1.1],
            [1060, 88, 1.5],
            [185, 220, 1.1],
            [970, 240, 1.3],
            [510, 210, 0.9],
            [680, 195, 1.2],
            [830, 270, 1],
            [330, 280, 0.85],
            [1135, 190, 1.2],
          ].map(([cx, cy, r], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill="#FFF6DC"
              opacity={0.38 + (i % 4) * 0.14}
            />
          ))}
        </svg>
      </div>

      {/* Plane 1: Distant Misty Kyoto Hills */}
      <motion.div
        style={{ y: farHillY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%]"
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0,250 C200,190 360,230 560,185 C770,138 960,195 1170,142 C1290,112 1380,128 1440,140 L1440,420 L0,420 Z"
            fill="var(--hill-far)"
            opacity="0.82"
            style={{ transition: 'fill 0.6s ease' }}
          />
        </svg>
      </motion.div>

      {/* Plane 2: Midground Sakura Canopy Mounds */}
      <motion.div
        style={{ y: midHillY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%]"
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Soft distant sakura crown */}
          <path
            d="M0,275 C110,230 190,248 275,205 C355,165 445,198 530,220 C720,265 920,175 1110,165 C1245,158 1345,112 1440,120 L1440,420 L0,420 Z"
            fill="var(--hill-sakura-far)"
            opacity="0.88"
            style={{ transition: 'fill 0.6s ease' }}
          />
          <path
            d="M0,310 C220,265 470,295 720,240 C970,185 1185,222 1440,170 L1440,420 L0,420 Z"
            fill="var(--hill-mid)"
            opacity="0.72"
            style={{ transition: 'fill 0.6s ease' }}
          />
        </svg>
      </motion.div>

      {/* Plane 3: Iconic Sloping Hikarizaka Hill, Poles & Catenary Lines */}
      <motion.div
        style={{ y: nearHillY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-4%] h-[42%]"
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Overhead subtle utility wires sweeping up the hill */}
          <path
            d="M-20,192 Q290,240 610,152 T1220,58 L1460,32"
            stroke="var(--pole-color)"
            strokeWidth="1"
            opacity="0.28"
          />
          <path
            d="M-20,204 Q300,252 612,164 T1222,68 L1460,42"
            stroke="var(--pole-color)"
            strokeWidth="0.9"
            opacity="0.22"
          />
          {/* Minimalist utility pole 1 */}
          <g opacity="0.42" style={{ transition: 'fill 0.6s ease' }}>
            <rect x="606" y="138" width="5" height="145" rx="2" fill="var(--pole-color)" />
            <rect x="590" y="148" width="38" height="3.5" rx="1.5" fill="var(--pole-color)" />
          </g>
          {/* Minimalist utility pole 2 (further up right) */}
          <g opacity="0.32" style={{ transition: 'fill 0.6s ease' }}>
            <rect x="1216" y="42" width="6" height="180" rx="2" fill="var(--pole-color)" />
            <rect x="1194" y="54" width="50" height="4" rx="1.5" fill="var(--pole-color)" />
          </g>

          {/* Soft cherry tree crowns lining the slope */}
          <ellipse cx="145" cy="272" rx="140" ry="62" fill="var(--hill-sakura-mid)" opacity="0.72" />
          <ellipse cx="1295" cy="186" rx="165" ry="74" fill="var(--hill-sakura-mid)" opacity="0.68" />

          {/* Sweeping diagonal slope road */}
          <path
            d="M0,332 C340,305 680,250 1050,192 C1210,168 1340,148 1440,132 L1440,360 L0,360 Z"
            fill="var(--hill-road)"
            opacity="0.88"
            style={{ transition: 'fill 0.6s ease' }}
          />
          {/* Delicate handrail along the hill */}
          <path
            d="M0,322 C340,295 680,240 1050,182 C1210,158 1340,138 1440,122"
            stroke="var(--pole-color)"
            strokeWidth="1.5"
            opacity="0.24"
          />
          {/* Soft fade into body background below hero */}
          <defs>
            <linearGradient id="hill-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--bg-sky-bottom)" stopOpacity="0" />
              <stop offset="100%" stopColor="var(--bg-sky-mid)" stopOpacity="0.96" />
            </linearGradient>
          </defs>
          <rect x="0" y="255" width="1440" height="105" fill="url(#hill-fade)" />
        </svg>
      </motion.div>

      {/* Plane 4: Soft Foreground Blossom Sprigs (Desktop corners) */}
      <motion.div
        style={{ y: fgBlossomY }}
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -top-6 -left-6 w-72 h-56 opacity-75"
      >
        <svg viewBox="0 0 300 220" fill="none" className="w-full h-full">
          <path
            d="M-10,18 C65,36 128,74 185,126"
            stroke="var(--pole-color)"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.28"
          />
          <circle cx="52" cy="34" r="26" fill="var(--hill-sakura-mid)" opacity="0.58" />
          <circle cx="96" cy="52" r="20" fill="var(--hill-sakura-far)" opacity="0.72" />
          <circle cx="132" cy="84" r="16" fill="var(--hill-sakura-mid)" opacity="0.55" />
          <circle cx="176" cy="118" r="10" fill="var(--accent-primary)" opacity="0.32" />
          <circle cx="72" cy="76" r="14" fill="var(--hill-sakura-far)" opacity="0.6" />
        </svg>
      </motion.div>

      {/* Main Content Grid */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 mx-auto w-full max-w-6xl px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center"
      >
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full glass-card px-4 py-1.5 text-xs font-mono-tech text-[var(--ink-secondary)]"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)] orb-glow" />
            <span>ACT 00</span>
            <span className="opacity-40">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3 text-[var(--accent-primary-text)]" />
              {PROFILE.location}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.06] tracking-tight text-[var(--ink-primary)]">
              {PROFILE.name}
            </h1>
            <p className="font-display text-lg sm:text-2xl text-[var(--accent-primary-text)] leading-snug">
              {PROFILE.tagline}
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]"
          >
            1st-year B.Tech CSE student at{' '}
            <span className="font-semibold text-[var(--ink-primary)]">KIIT University</span>.
            Building real low-level intuition from Beej&apos;s Guide, javascript.info, and official
            Node.js docs — and directing AI coding agents to prototype ambitious tools like{' '}
            <span className="font-medium text-[var(--ink-primary)]">Autopilot-Bot (v2)</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <button
              type="button"
              onClick={() => {
                playChime(soundEnabled, 2);
                onNavigate('#learning');
              }}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white bg-[var(--accent-primary)] hover:brightness-105 shadow-md transition-all cursor-pointer"
              style={{
                color: theme === 'illusion' ? '#121826' : '#FFFDFB',
                boxShadow: '0 10px 26px -10px var(--accent-primary)',
              }}
            >
              <Sparkles className="h-4 w-4" />
              Explore Journey
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => playChime(soundEnabled, 4)}
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium glass-card text-[var(--ink-primary)] hover:border-[var(--border-strong)] hover:-translate-y-0.5 transition-all"
            >
              <Github className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="inline-flex flex-wrap items-center gap-3 mt-1 rounded-full glass-card px-4 py-1.5 text-xs font-mono-tech text-[var(--ink-secondary)]"
          >
            <span>{PROFILE.totalCommitsLabel}</span>
            <span className="opacity-40">•</span>
            <span>{liveRepoCount !== null ? `${liveRepoCount} public repos` : '5+ public repos'}</span>
          </motion.div>
        </div>

        {/* Right Column: Tilted Glass Portrait / Emblem Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div
            onPointerMove={handleTiltMove}
            onPointerLeave={resetTilt}
            style={{
              transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="relative w-full max-w-[340px]"
          >
            <div className="glass-card vn-frame rounded-3xl p-5 sm:p-6 overflow-hidden">
              {/* Soft inner halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full blur-2xl"
                style={{ background: 'var(--accent-primary-soft)' }}
              />

              {PORTRAIT_SRC ? (
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)]">
                  <img
                    src={PORTRAIT_SRC}
                    alt={PROFILE.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ) : (
                /* Bespoke Clannad-inspired monogram & Light Orb artwork */
                <div
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] flex flex-col items-center justify-center p-6"
                  style={{
                    background:
                      theme === 'spring'
                        ? 'linear-gradient(155deg, rgba(255,250,246,0.92) 0%, rgba(242,216,225,0.68) 56%, rgba(213,225,238,0.72) 100%)'
                        : 'linear-gradient(155deg, rgba(16,24,44,0.94) 0%, rgba(30,36,64,0.88) 54%, rgba(24,42,68,0.86) 100%)',
                  }}
                >
                  {/* Delicate orbital rings */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 260 320"
                    className="absolute inset-0 h-full w-full opacity-55"
                    fill="none"
                  >
                    <circle
                      cx="130"
                      cy="148"
                      r="86"
                      stroke="var(--accent-primary)"
                      strokeWidth="0.8"
                      strokeDasharray="3 6"
                      opacity="0.6"
                    />
                    <circle
                      cx="130"
                      cy="148"
                      r="64"
                      stroke="var(--accent-secondary)"
                      strokeWidth="0.7"
                      opacity="0.5"
                    />
                    {/* Subtle stylized sakura branch accent */}
                    <path
                      d="M14,258 C78,236 122,214 198,200"
                      stroke="var(--pole-color)"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      opacity="0.35"
                    />
                    <circle cx="88" cy="230" r="9" fill="var(--accent-primary)" opacity="0.28" />
                    <circle cx="144" cy="210" r="6" fill="var(--accent-orb)" opacity="0.36" />
                    <circle cx="192" cy="199" r="5" fill="var(--accent-primary)" opacity="0.45" />
                    {/* Floating miniature light orbs */}
                    <circle cx="64" cy="86" r="5" fill="var(--accent-orb)" opacity="0.55" />
                    <circle cx="204" cy="96" r="7" fill="var(--accent-primary)" opacity="0.4" />
                    <circle cx="186" cy="252" r="4" fill="var(--accent-secondary)" opacity="0.5" />
                  </svg>

                  {/* Central luminous orb holding monogram */}
                  <div className="relative flex h-32 w-32 items-center justify-center rounded-full glass-card-strong orb-glow">
                    <span className="font-display text-5xl font-medium tracking-wider text-[var(--ink-primary)]">
                      {PROFILE.monogram}
                    </span>
                  </div>

                  <div className="relative z-10 mt-6 text-center space-y-1">
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent-primary-text)]">
                      KIIT · B.Tech CSE
                    </p>
                    <p className="text-xs text-[var(--ink-muted)]">Class of 2030 · 1st Year</p>
                  </div>
                </div>
              )}

              {/* Bottom caption strip */}
              <div className="mt-4 flex items-center justify-between text-[11px] font-mono-tech text-[var(--ink-muted)]">
                <span>@{PROFILE.githubHandle}</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/80" />
                  Open to learn
                </span>
              </div>
            </div>

            {/* Floating micro-pill */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-2 absolute -bottom-4 -left-6 glass-card-strong rounded-full px-3.5 py-2 text-[11px] font-mono-tech text-[var(--ink-primary)]"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  background: 'var(--accent-orb)',
                  boxShadow: '0 0 10px var(--accent-orb-glow)',
                }}
              />
              <span>13/13 JS sections done</span>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Scroll Cue */}
      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        onClick={() => {
          playChime(soundEnabled, 0);
          onNavigate('#about');
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-[11px] font-mono-tech tracking-widest uppercase text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
      >
        <span>Scroll the hill</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
      </motion.button>
    </section>
  );
}
