import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import config from "../config/config.js";

/**
 * LoadingScreen — Cinematic intro: animated candle, shimmering title,
 * and smooth progress bar. Calls onFinish() when done.
 */
export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  const sparkles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        size: 2 + Math.random() * 3,
        top: Math.random() * 100,
        left: Math.random() * 100,
        delay: Math.random() * 3.5,
      })),
    []
  );

  useEffect(() => {
    const duration = config.loadingDuration;
    const start = performance.now();
    let raf;
    let finishTimer;

    const tick = (now) => {
      const pct = Math.min(100, ((now - start) / duration) * 100);
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        finishTimer = setTimeout(onFinish, 650);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (finishTimer) clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
          style={{
            background:
              "radial-gradient(ellipse at center, var(--color-surface) 0%, var(--color-surface-dark) 100%)",
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.65, ease: "easeInOut" }}
        >
          {/* Ambient sparkles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {sparkles.map((s) => (
              <span
                key={s.id}
                className="absolute rounded-full bg-accent animate-twinkle"
                style={{
                  width: `${s.size}px`,
                  height: `${s.size}px`,
                  top: `${s.top}%`,
                  left: `${s.left}%`,
                  animationDelay: `${s.delay}s`,
                  opacity: 0.55,
                }}
              />
            ))}
          </div>

          {/* Candle */}
          <motion.div
            className="relative mb-10"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <div className="relative w-5 h-24 mx-auto rounded-sm bg-gradient-to-b from-secondary-light to-secondary shadow-lg">
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-[2px] h-3.5 bg-yellow-900/60" />
              <div
                className="absolute -top-8 left-1/2 w-5 h-8 rounded-full bg-gradient-to-t from-accent via-accent-light to-white animate-candle-flicker blur-[1px]"
                style={{ filter: "drop-shadow(0 0 14px var(--color-accent))" }}
              />
            </div>
            {/* Plate glow */}
            <div
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-4 rounded-full blur-xl opacity-50"
              style={{ background: "var(--color-accent)" }}
            />
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold gradient-text text-center px-6 leading-tight"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.9 }}
          >
            Preparing something magical
          </motion.h1>
          <motion.p
            className="mt-3 text-sm sm:text-base text-themed-muted tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.9 }}
          >
            for {config.name}&apos;s celebration…
          </motion.p>

          {/* Progress bar */}
          <div className="mt-12 w-56 sm:w-72 h-1.5 rounded-full bg-primary/15 dark:bg-white/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
              style={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
          <p className="mt-3 text-xs text-themed-muted font-mono tabular-nums">
            {Math.floor(progress)}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
