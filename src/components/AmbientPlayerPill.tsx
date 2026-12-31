import { AnimatePresence, motion } from 'framer-motion';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';

interface AmbientPlayerPillProps {
  isPlaying: boolean;
  volume: number;
  onTogglePlay: () => void;
  onChangeVolume: (vol: number) => void;
}

export function AmbientPlayerPill({
  isPlaying,
  volume,
  onTogglePlay,
  onChangeVolume,
}: AmbientPlayerPillProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 left-5 z-40"
    >
      <div className="glass-nav rounded-full flex items-center gap-2.5 pl-2 pr-3.5 py-2 transition-all duration-300">
        {/* Play / Pause circular orb button */}
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause Quiet Tide ambient piano' : 'Play Quiet Tide ambient piano'}
          title={isPlaying ? 'Pause ambient piano' : 'Play Quiet Tide (Roaring Tides II–inspired piano)'}
          className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-primary)] transition-transform hover:scale-105 cursor-pointer"
          style={{
            color: 'var(--accent-primary-ink)',
            boxShadow: isPlaying ? '0 0 14px var(--accent-orb-glow)' : 'none',
          }}
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />}
        </button>

        {/* Track label + gentle animated bars */}
        <button
          type="button"
          onClick={onTogglePlay}
          className="flex items-center gap-2 text-left cursor-pointer pr-1"
        >
          {isPlaying ? (
            <span className="flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
              {[0, 1, 2].map((bar) => (
                <motion.span
                  key={bar}
                  animate={{ height: ['35%', '100%', '45%', '85%', '35%'] }}
                  transition={{
                    duration: 1.4 + bar * 0.25,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="w-[2.5px] rounded-full bg-[var(--accent-primary-text)]"
                />
              ))}
            </span>
          ) : (
            <Music className="h-3.5 w-3.5 text-[var(--accent-primary-text)]" />
          )}

          <div className="leading-tight">
            <p className="text-[11px] font-medium text-[var(--ink-primary)] whitespace-nowrap">
              Quiet Tide
            </p>
            <p className="hidden sm:block text-[10px] font-mono-tech text-[var(--ink-muted)] whitespace-nowrap">
              {isPlaying ? 'Ambient piano' : 'Play OST vibe'}
            </p>
          </div>
        </button>

        {/* Expandable volume slider when playing */}
        <AnimatePresence initial={false}>
          {isPlaying && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 'auto', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="hidden sm:flex items-center gap-2 overflow-hidden pl-2 border-l border-[var(--border-hairline)]"
            >
              {volume <= 0.01 ? (
                <VolumeX className="h-3.5 w-3.5 text-[var(--ink-muted)] shrink-0" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-[var(--ink-muted)] shrink-0" />
              )}
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={volume}
                aria-label="Ambient piano volume"
                onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
                className="w-16 h-1 accent-[var(--accent-primary)] cursor-pointer"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
