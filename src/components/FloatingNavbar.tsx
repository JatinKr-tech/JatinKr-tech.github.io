import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { ThemeMode } from '../hooks/useTheme';
import { playChime } from '../utils/chime';

interface FloatingNavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onNavigate: (selector: string) => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'learning', label: 'Learning' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export function FloatingNavbar({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onNavigate,
}: FloatingNavbarProps) {
  const [activeId, setActiveId] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -55% 0px', threshold: [0.1, 0.3, 0.55] }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = (id: string) => {
    setMenuOpen(false);
    playChime(soundEnabled);
    onNavigate(`#${id}`);
  };

  return (
    <>
      <header className="fixed top-4 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
        <motion.nav
          aria-label="Primary Navigation"
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto glass-nav rounded-full flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 transition-all duration-300 ${
            scrolled ? 'scale-[0.985]' : ''
          }`}
        >
          {/* Brand Monogram Orb */}
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="flex items-center gap-2 pr-2 sm:pr-3 border-r border-[var(--border-hairline)] cursor-pointer group"
            aria-label="Scroll to top"
          >
            <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#FFF6E5] via-[var(--accent-primary)] to-[var(--accent-secondary)] orb-glow transition-transform duration-300 group-hover:scale-110">
              <span className="h-2 w-2 rounded-full bg-white/90" />
            </span>
            <span className="font-display text-sm font-semibold tracking-wide text-[var(--ink-primary)] hidden xs:inline">
              Jatin
            </span>
          </button>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={`relative px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[var(--ink-primary)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[var(--accent-primary-soft)] border border-[var(--border-hairline)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Controls */}
          <div className="flex items-center gap-1.5 pl-1 sm:pl-2 sm:border-l border-[var(--border-hairline)]">
            {/* Opt-in Ambient Piano Toggle */}
            <button
              type="button"
              onClick={onToggleSound}
              title={
                soundEnabled
                  ? 'Pause Quiet Tide ambient piano'
                  : 'Play Quiet Tide ambient piano'
              }
              aria-label={
                soundEnabled
                  ? 'Pause Quiet Tide ambient piano'
                  : 'Play Quiet Tide ambient piano'
              }
              aria-pressed={soundEnabled}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer ${
                soundEnabled
                  ? 'text-[var(--accent-primary-text)] bg-[var(--accent-primary-soft)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--accent-primary-soft)]'
              }`}
            >
              {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>

            {/* Light Orb Theme Toggle: Spring Hill <-> Illusionary World */}
            <button
              type="button"
              onClick={() => {
                onToggleTheme();
                playChime(soundEnabled, theme === 'spring' ? 4 : 1);
              }}
              aria-label={
                theme === 'spring'
                  ? 'Switch to Illusionary World (Dark mode)'
                  : 'Switch to Spring Hill (Light mode)'
              }
              title={theme === 'spring' ? 'Enter Illusionary World' : 'Return to Spring Hill'}
              className="flex items-center gap-2 rounded-full pl-2 pr-3 py-1.5 text-xs font-medium bg-[var(--accent-primary-soft)] hover:border-[var(--border-strong)] border border-[var(--border-hairline)] text-[var(--ink-primary)] transition-all cursor-pointer group"
            >
              <motion.span
                key={theme}
                initial={{ scale: 0.7, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35 }}
                className="relative flex h-3.5 w-3.5 items-center justify-center rounded-full"
                style={{
                  background:
                    theme === 'spring'
                      ? 'radial-gradient(circle at 35% 35%, #FFFDF8, #E28FA7 55%, #C96886)'
                      : 'radial-gradient(circle at 35% 35%, #FFFBE8, #F5D28A 55%, #85BBE0)',
                  boxShadow:
                    theme === 'spring'
                      ? '0 0 10px rgba(212, 122, 150, 0.65)'
                      : '0 0 14px rgba(240, 198, 116, 0.85)',
                }}
              />
              <span className="hidden sm:inline whitespace-nowrap">
                {theme === 'spring' ? 'Illusion' : 'Spring'}
              </span>
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="md:hidden flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-primary)] hover:bg-[var(--accent-primary-soft)] transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Dropdown Sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed top-20 inset-x-4 z-40 md:hidden glass-card-strong rounded-2xl p-3"
          >
            <ul className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      activeId === item.id
                        ? 'bg-[var(--accent-primary-soft)] text-[var(--ink-primary)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--accent-primary-soft)]'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
