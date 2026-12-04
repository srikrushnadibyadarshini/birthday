import { motion } from "framer-motion";
import config from "../config/config.js";
import FloatingParticles from "./FloatingParticles.jsx";
import { fireConfettiSide } from "../utils/celebrationEffects.js";

/**
 * Hero — Full-viewport opening section with animated name reveal,
 * ambient particles, floating emoji accents, main birthday surprise CTA
 * (which starts the birthday music + confetti + scrolls to cake), and scroll cue.
 */
export default function Hero({ musicControls }) {
  const words = config.name.split(" ");
  const { isPlaying, play, togglePlay } = musicControls || {};

  const handleOpenSurprise = () => {
    play?.();
    fireConfettiSide();
    const target = document.getElementById("cake");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-24 text-center"
    >
      {/* Background layers */}
      <div className="absolute inset-0 -z-10" style={{ background: "var(--color-surface-dark)" }} />
      <div
        className="absolute inset-0 -z-10 opacity-40"
        style={{ background: "radial-gradient(circle at 50% 20%, var(--color-primary), transparent 60%)" }}
      />
      <div
        className="absolute inset-0 -z-10 opacity-30"
        style={{ background: "radial-gradient(circle at 80% 80%, var(--color-secondary), transparent 55%)" }}
      />

      {/* Large glow orb */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[65vw] h-[65vw] max-w-[700px] max-h-[700px] rounded-full -z-10 opacity-25 blur-3xl"
        style={{ background: "var(--color-primary)" }}
      />

      <FloatingParticles count={38} />

      {/* Eyebrow */}
      <motion.p
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="text-xs sm:text-sm tracking-[0.35em] uppercase text-themed-muted mb-5 font-medium"
      >
        {config.heroTitle}
      </motion.p>

      {/* Animated name (grouped by word so multi-word names wrap cleanly on mobile) */}
      <h1 className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl leading-tight flex flex-wrap justify-center gap-x-[0.3em] mb-1">
        {words.map((word, wordIdx) => {
          const offset = words
            .slice(0, wordIdx)
            .reduce((sum, w) => sum + w.length + 1, 0);
          return (
            <span key={wordIdx} className="inline-flex whitespace-nowrap">
              {word.split("").map((letter, charIdx) => (
                <motion.span
                  key={charIdx}
                  initial={{ opacity: 0, y: 50, rotateX: -60 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    delay: 0.4 + (offset + charIdx) * 0.06,
                    duration: 0.65,
                    ease: [0.34, 1.56, 0.64, 1],
                  }}
                  className="inline-block gradient-text-animated"
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          );
        })}
      </h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.35, duration: 0.85 }}
        className="mt-6 max-w-lg text-sm sm:text-base md:text-lg text-themed-secondary font-light leading-relaxed px-2"
      >
        {config.heroSubtitle}
      </motion.p>

      {/* Main Birthday Surprise CTA + Secondary music toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 1.85, duration: 0.65, ease: [0.34, 1.56, 0.64, 1] }}
        className="mt-9 flex flex-col sm:flex-row items-center gap-3.5"
      >
        <motion.button
          onClick={handleOpenSurprise}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-7 sm:px-8 py-3.5 rounded-full bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] text-white font-semibold text-sm sm:text-base shadow-xl glow-ring flex items-center gap-2.5"
        >
          <span>✨</span>
          <span>Open Birthday Surprise</span>
          <span>🎉</span>
        </motion.button>

        {togglePlay && (
          <button
            onClick={togglePlay}
            className="px-5 py-3 rounded-full glass text-xs sm:text-sm text-themed-secondary hover:text-themed hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            aria-label={isPlaying ? "Pause birthday music" : "Play birthday music"}
          >
            <span>{isPlaying ? "⏸" : "🎵"}</span>
            <span>{isPlaying ? "Pause Music" : "Play Music"}</span>
          </button>
        )}
      </motion.div>

      {/* Floating emoji accents */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {["🎂", "🎈", "✨", "🎉", "🥳", "⭐"].map((emoji, i) => (
          <motion.span
            key={i}
            className="absolute text-2xl sm:text-3xl md:text-4xl select-none"
            style={{
              top: `${14 + i * 12}%`,
              left: i % 2 === 0 ? `${5 + i * 4}%` : undefined,
              right: i % 2 !== 0 ? `${5 + i * 4}%` : undefined,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.72, y: [0, -20, 0] }}
            transition={{
              opacity: { delay: 1.4 + i * 0.1, duration: 0.6 },
              y: { duration: 4 + i * 0.8, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 },
            }}
          >
            {emoji}
          </motion.span>
        ))}
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#cake"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.3, duration: 1 }}
        aria-label="Scroll to birthday cake"
        className="absolute bottom-7 flex flex-col items-center gap-2 text-themed-muted hover:text-themed transition-colors"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-9 rounded-full border border-themed flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 rounded-full bg-current opacity-70" />
        </motion.div>
      </motion.a>
    </section>
  );
}
