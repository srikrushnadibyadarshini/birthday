import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useBlowDetector } from "../hooks/useBlowDetector.js";
import { fireConfettiBurst } from "../utils/celebrationEffects.js";
import AnimatedSection, { SectionHeading } from "./AnimatedSection.jsx";

const CANDLE_COUNT = 6;

/**
 * CakeSection — Interactive birthday cake with lit candles.
 * Users can blow via mic or tap the button to extinguish all candles.
 * Fires confetti and shows a wish message on success.
 */
export default function CakeSection() {
  const [litCandles, setLitCandles] = useState(
    Array.from({ length: CANDLE_COUNT }, () => true)
  );
  const [allBlown, setAllBlown] = useState(false);
  const [micActive, setMicActive] = useState(false);

  const extinguishAll = () =>
    setLitCandles(Array.from({ length: CANDLE_COUNT }, () => false));

  const { start, stop, supported, permissionDenied } = useBlowDetector({
    threshold: 0.15,
    onBlow: () => extinguishAll(),
  });

  useEffect(() => {
    if (litCandles.every((lit) => !lit) && !allBlown) {
      setAllBlown(true);
      fireConfettiBurst();
      stop();
      setMicActive(false);
    }
  }, [litCandles, allBlown, stop]);

  const handleMicBlow = async () => {
    if (micActive) {
      stop();
      setMicActive(false);
      return;
    }
    try {
      setMicActive(true);
      await start();
    } catch {
      setMicActive(false);
    }
  };

  const handleRelight = () => {
    setLitCandles(Array.from({ length: CANDLE_COUNT }, () => true));
    setAllBlown(false);
  };

  return (
    <AnimatedSection id="cake" className="max-w-3xl mx-auto">
      <SectionHeading
        eyebrow="Make a wish"
        title="Blow Out the Candles"
        subtitle="Use your microphone for the full experience, or just tap the button!"
      />

      <div className="relative flex flex-col items-center pt-4">
        {/* Candles row */}
        <div className="flex gap-3.5 sm:gap-5 mb-1.5 z-10">
          {litCandles.map((lit, i) => (
            <div key={i} className="relative w-3.5 sm:w-4 h-16 sm:h-20">
              {/* Candle body with subtle diagonal stripe feel */}
              <div className="absolute bottom-0 w-full h-full rounded-t-sm rounded-b-[2px] bg-gradient-to-b from-secondary-light to-secondary shadow-md overflow-hidden">
                <div className="w-full h-1.5 bg-white/30 mt-3" />
                <div className="w-full h-1.5 bg-white/25 mt-4" />
              </div>
              {/* Wick */}
              <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-[2px] h-2 bg-amber-950/70 rounded-full" />
              {/* Flame */}
              <AnimatePresence>
                {lit && (
                  <motion.div
                    key="flame"
                    exit={{ opacity: 0, scale: 0, y: -10 }}
                    className="absolute -top-7 left-1/2 w-3.5 sm:w-4 h-7 rounded-full bg-gradient-to-t from-accent via-accent-light to-white animate-candle-flicker"
                    style={{ filter: "drop-shadow(0 0 12px var(--color-accent))" }}
                  />
                )}
              </AnimatePresence>
              {/* Smoke wisp when blown */}
              {!lit && (
                <motion.div
                  initial={{ opacity: 0, y: 0 }}
                  animate={{ opacity: [0, 0.55, 0], y: -18 }}
                  transition={{ duration: 1.4 }}
                  className="absolute -top-5 left-1/2 -translate-x-1/2 w-2 h-5 rounded-full bg-slate-400/50 dark:bg-white/40 blur-[2px]"
                />
              )}
            </div>
          ))}
        </div>

        {/* Cake body */}
        <div className="relative w-72 sm:w-96 md:w-[25rem] drop-shadow-2xl">
          {/* Top layer + frosting drips */}
          <div className="h-12 sm:h-14 rounded-t-2xl bg-gradient-to-b from-primary-light to-primary relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-3 bg-white/25 rounded-t-2xl" />
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="absolute bottom-1 w-3 h-3 rounded-full bg-secondary-light/85"
                style={{ left: `${7 + i * 11.5}%` }}
              />
            ))}
          </div>
          {/* Middle layer */}
          <div className="h-16 sm:h-20 bg-gradient-to-b from-secondary to-secondary-light/80 relative">
            <div className="absolute inset-x-0 top-0 h-2 bg-white/25" />
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white/40"
                style={{ left: `${10 + i * 15}%` }}
              />
            ))}
          </div>
          {/* Base layer */}
          <div className="h-14 sm:h-16 rounded-b-2xl bg-gradient-to-b from-primary to-primary-dark relative">
            <div className="absolute inset-x-0 top-0 h-2 bg-white/20" />
          </div>
          {/* Cake plate */}
          <div className="mx-auto w-[108%] -ml-[4%] h-3 rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          {/* Plate shadow */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[112%] h-5 rounded-full bg-black/25 blur-lg -z-10" />
          {/* Warm glow when candles lit */}
          {!allBlown && (
            <div
              className="absolute -inset-2 rounded-2xl -z-10 opacity-20 blur-xl"
              style={{ background: "var(--color-accent)" }}
            />
          )}
        </div>

        {/* Controls */}
        <div className="mt-12 text-center">
          <AnimatePresence mode="wait">
            {allBlown ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                className="flex flex-col items-center gap-4"
              >
                <span className="text-5xl">🎉</span>
                <p className="font-display text-xl sm:text-2xl gradient-text font-semibold">
                  Wish made! May it come true ✨
                </p>
                <button
                  onClick={handleRelight}
                  className="text-sm text-themed-muted underline underline-offset-4 hover:text-themed transition-colors"
                >
                  Relight candles
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="controls"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col sm:flex-row items-center gap-3 justify-center"
              >
                {supported && !permissionDenied && (
                  <button
                    onClick={handleMicBlow}
                    className="px-6 py-3 rounded-full glass text-themed font-medium hover:scale-105 active:scale-95 transition-all flex items-center gap-2 text-sm sm:text-base"
                  >
                    <span className={micActive ? "animate-pulse" : ""}>🎙️</span>
                    {micActive ? "Listening… blow now! (tap to cancel)" : "Blow with mic"}
                  </button>
                )}
                <button
                  onClick={extinguishAll}
                  className="px-7 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-xl hover:scale-105 active:scale-95 transition-all glow-ring-pink text-sm sm:text-base"
                >
                  💨 Blow Candles
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          {permissionDenied && !allBlown && (
            <p className="mt-3 text-xs text-themed-muted">
              Microphone unavailable — no worries, the button works perfectly!
            </p>
          )}
        </div>
      </div>
    </AnimatedSection>
  );
}
