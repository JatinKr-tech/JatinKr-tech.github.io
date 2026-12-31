import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useGitHubStats } from './hooks/useGitHubStats';
import { AtmosphericCanvas } from './components/AtmosphericCanvas';
import { FloatingNavbar } from './components/FloatingNavbar';
import { AmbientPlayerPill } from './components/AmbientPlayerPill';
import { HeroHill } from './components/HeroHill';
import { AboutSection } from './components/AboutSection';
import { LearningOrbsSection } from './components/LearningOrbsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { TimelineSection } from './components/TimelineSection';
import { ContactFooter } from './components/ContactFooter';
import { ambientPiano } from './utils/ambientPiano';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { scrollToSection } = useSmoothScroll();
  const githubStats = useGitHubStats();
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [volume, setVolume] = useState(0.55);

  useEffect(() => {
    return () => {
      ambientPiano.stop();
    };
  }, []);

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        ambientPiano.setVolume(volume);
        ambientPiano.start();
      } else {
        ambientPiano.stop();
      }
      return next;
    });
  };

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    ambientPiano.setVolume(nextVol);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        {/* Tactile subtle grain backdrop */}
        <div aria-hidden="true" className="fixed inset-0 z-0 atmosphere-grain opacity-60" />

        {/* Ambient drifting sakura petals (Spring Hill) / ascending Light Orbs (Illusionary World) */}
        <AtmosphericCanvas theme={theme} />

        {/* Floating frosted navigation with Light Orb theme toggle */}
        <FloatingNavbar
          theme={theme}
          onToggleTheme={toggleTheme}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onNavigate={scrollToSection}
        />

        {/* Minimalist Roaring Tides II-inspired felt-piano player pill */}
        <AmbientPlayerPill
          isPlaying={soundEnabled}
          volume={volume}
          onTogglePlay={handleToggleSound}
          onChangeVolume={handleVolumeChange}
        />

        <main className="relative z-20">
          <HeroHill
            theme={theme}
            soundEnabled={soundEnabled}
            onNavigate={scrollToSection}
            liveRepoCount={githubStats.publicRepos}
          />
          <AboutSection />
          <LearningOrbsSection soundEnabled={soundEnabled} liveRepos={githubStats.repos} />
          <ProjectsSection soundEnabled={soundEnabled} />
          <SkillsSection />
          <TimelineSection />
        </main>

        <ContactFooter soundEnabled={soundEnabled} />
      </div>
    </MotionConfig>
  );
}
