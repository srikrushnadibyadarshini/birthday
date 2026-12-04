import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection, { SectionHeading } from "./AnimatedSection.jsx";
import { useCelebration } from "../context/CelebrationContext.jsx";
import { fireConfettiCannon } from "../utils/celebrationEffects.js";
import config from "../config/config.js";

/**
 * GiftSection — Locked until both mini-games complete.
 * Clicking the gift box animates the lid off, fires confetti,
 * and reveals the "Reveal the Finale" button.
 */
export default function GiftSection({ onUnlockFinale, onPlayMusic }) {
  const { allActivitiesComplete, giftOpened, openGift } = useCelebration();
  const [justOpened, setJustOpened] = useState(false);

  const handleOpen = () => {
    if (!allActivitiesComplete || giftOpened) return;
    openGift();
    setJustOpened(true);
    fireConfettiCannon(0.6);
    onPlayMusic?.();
    setTimeout(() => setJustOpened(false), 1500);
  };

  return (
    <AnimatedSection id="gift" className="max-w-2xl mx-auto text-center">
      <SectionHeading
        eyebrow={allActivitiesComplete ? "🎁 Unlocked!" : "Almost there…"}
        title="Your Surprise Gift"
        subtitle={
          allActivitiesComplete
            ? "Tap the gift box to open it!"
            : "Complete both activities above to unlock this gift."
        }
      />

      <div className="relative flex flex-col items-center">
        <motion.button
          onClick={handleOpen}
          disabled={!allActivitiesComplete}
          aria-label={giftOpened ? "Gift opened" : "Open your gift"}
          whileHover={
            allActivitiesComplete && !giftOpened
              ? { scale: 1.06, rotate: [-2, 2, -2, 0] }
              : {}
          }
          whileTap={
            allActivitiesComplete && !giftOpened ? { scale: 0.94 } : {}
          }
          transition={{ duration: 0.5 }}
          className={`relative w-48 h-48 sm:w-60 sm:h-60 ${
            allActivitiesComplete
              ? "cursor-pointer"
              : "cursor-not-allowed opacity-45"
          }`}
        >
          {/* Pulsing glow when unlocked */}
          {allActivitiesComplete && !giftOpened && (
            <div className="absolute inset-0 rounded-full bg-accent/25 blur-3xl animate-pulse-glow" />
          )}

          {/* Box body */}
          <div className="absolute bottom-0 left-0 right-0 h-[60%] rounded-xl bg-gradient-to-br from-primary to-primary-dark shadow-2xl">
            <div className="absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 bg-secondary/85" />
            <div className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-secondary/85" />
          </div>

          {/* Lid */}
          <motion.div
            animate={
              giftOpened
                ? { y: -80, rotate: -30, opacity: 0 }
                : { y: 0, rotate: 0, opacity: 1 }
            }
            transition={{ duration: 0.75, ease: [0.34, 1.56, 0.64, 1] }}
            className="absolute top-[28%] left-0 right-0 h-[25%] rounded-lg bg-gradient-to-br from-secondary-light to-secondary shadow-lg z-10 origin-bottom"
          >
            <div className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-primary-light/60" />
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex">
              <div className="w-6 h-6 rounded-full bg-accent -mr-2 rotate-[-22deg] shadow-md" />
              <div className="w-6 h-6 rounded-full bg-accent -ml-2 rotate-[22deg] shadow-md" />
            </div>
          </motion.div>

          {/* Sparkle flash on open */}
          <AnimatePresence>
            {justOpened && (
              <motion.div
                initial={{ opacity: 1, scale: 0.5 }}
                animate={{ opacity: 0, scale: 2.4 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9 }}
                className="absolute inset-0 rounded-full bg-white/50 blur-2xl"
              />
            )}
          </AnimatePresence>
        </motion.button>

        {/* Post-open CTA */}
        <AnimatePresence>
          {giftOpened && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.6,
                duration: 0.7,
                ease: [0.34, 1.56, 0.64, 1],
              }}
              className="mt-10 flex flex-col items-center gap-5"
            >
              <p className="font-display text-lg sm:text-xl text-themed-secondary">
                One more surprise awaits, {config.name}…
              </p>
              <motion.button
                onClick={onUnlockFinale}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-secondary to-accent text-slate-950 font-bold shadow-2xl glow-ring-pink text-sm sm:text-base"
              >
                ✨ Reveal the Finale
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Locked hint */}
        {!allActivitiesComplete && (
          <p className="mt-6 text-xs text-themed-muted">
            🔒 Complete both mini-games above to unlock
          </p>
        )}
      </div>
    </AnimatedSection>
  );
}
