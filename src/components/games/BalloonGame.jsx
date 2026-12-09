import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import config from "../../config/config.js";
import { useCelebration } from "../../context/CelebrationContext.jsx";
import { fireConfettiBurst } from "../../utils/celebrationEffects.js";

const BALLOON_COLORS = [
  "from-pink-400 to-pink-600",
  "from-purple-400 to-purple-600",
  "from-amber-300 to-amber-500",
  "from-sky-400 to-sky-600",
  "from-rose-400 to-rose-600",
  "from-violet-400 to-violet-600",
  "from-emerald-400 to-emerald-600",
  "from-orange-400 to-orange-600",
];

const TOTAL_BALLOONS = 10;

export default function BalloonGame() {
  const { completeBalloons, balloonsComplete } = useCelebration();
  const [poppedIds, setPoppedIds] = useState(() => new Set());

  const balloons = useMemo(
    () =>
      Array.from({ length: TOTAL_BALLOONS }, (_, i) => ({
        id: i,
        left: 4 + i * (84 / TOTAL_BALLOONS) + (Math.random() * 3 - 1.5),
        delay: (i % 5) * 0.55 + Math.random() * 0.4,
        duration: 8.5 + Math.random() * 4,
        color: BALLOON_COLORS[i % BALLOON_COLORS.length],
        size: 62 + Math.random() * 24,
      })),
    []
  );

  const popBalloon = (id) => {
    if (poppedIds.has(id)) return;
    const updated = new Set(poppedIds);
    updated.add(id);
    setPoppedIds(updated);
    if (updated.size === TOTAL_BALLOONS) fireConfettiBurst();
  };

  useEffect(() => {
    if (poppedIds.size === TOTAL_BALLOONS && !balloonsComplete) {
      const t = setTimeout(() => completeBalloons(), 600);
      return () => clearTimeout(t);
    }
  }, [poppedIds, balloonsComplete, completeBalloons]);

  const allPopped = poppedIds.size === TOTAL_BALLOONS || balloonsComplete;

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {!allPopped ? (
          <motion.div
            key="game"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="relative h-[420px] sm:h-[500px] rounded-3xl overflow-hidden glass">
              {/* Counter */}
              <div className="absolute top-4 inset-x-0 flex justify-center z-10 pointer-events-none">
                <span className="glass px-4 py-1.5 rounded-full text-xs sm:text-sm text-themed-secondary font-medium">
                  🎈 {poppedIds.size} / {TOTAL_BALLOONS} popped
                </span>
              </div>

              {/* Balloons */}
              {balloons.map((b) => {
                const isPopped = poppedIds.has(b.id);
                return (
                  <motion.button
                    key={b.id}
                    type="button"
                    onClick={() => popBalloon(b.id)}
                    aria-label={`Pop balloon ${b.id + 1}`}
                    className="absolute bottom-0 cursor-pointer touch-manipulation select-none"
                    style={{ left: `${b.left}%`, width: b.size, height: b.size * 1.25 }}
                    initial={{ y: 120, opacity: 0 }}
                    animate={
                      isPopped
                        ? { opacity: 0, scale: 1.8 }
                        : { y: [120, -560], opacity: [0, 1, 1, 0.9] }
                    }
                    transition={
                      isPopped
                        ? { duration: 0.22, ease: "easeOut" }
                        : {
                            y: {
                              duration: b.duration,
                              repeat: Infinity,
                              repeatType: "loop",
                              ease: "linear",
                              delay: b.delay,
                            },
                            opacity: {
                              duration: b.duration,
                              repeat: Infinity,
                              repeatType: "loop",
                              times: [0, 0.08, 0.9, 1],
                              delay: b.delay,
                            },
                          }
                    }
                    whileHover={!isPopped ? { scale: 1.1, rotate: 4 } : {}}
                    whileTap={!isPopped ? { scale: 0.85 } : {}}
                  >
                    <div
                      className={`w-full h-[82%] rounded-[50%] bg-gradient-to-br ${b.color} shadow-xl relative`}
                      style={{ boxShadow: "inset -8px -10px 18px rgba(0,0,0,0.18)" }}
                    >
                      <div className="absolute top-3 left-4 w-3 h-5 rounded-full bg-white/45 blur-[1px]" />
                    </div>
                    <div className="w-[2px] h-7 bg-primary/40 dark:bg-white/40 mx-auto" />
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            className="glass rounded-3xl p-10 sm:p-14 text-center"
          >
            <p className="text-5xl mb-5">🎈✨</p>
            <p className="font-display text-2xl sm:text-3xl font-semibold gradient-text mb-3">
              Message Unlocked!
            </p>
            <p className="text-themed-secondary text-base sm:text-lg leading-relaxed max-w-sm mx-auto">
              {config.activities.balloonMessage}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
