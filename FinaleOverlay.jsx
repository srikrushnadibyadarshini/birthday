import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import config from "../config/config.js";
import { startFireworksLoop } from "../utils/celebrationEffects.js";

/** Floating paper lanterns that rise from the bottom during the finale */
function FloatingLanterns() {
  const lanterns = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: 4 + i * 9.5 + Math.random() * 4,
        delay: i * 0.65,
        duration: 7 + Math.random() * 4,
        size: 26 + Math.random() * 20,
      })),
    []
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {lanterns.map((l) => (
        <div
          key={l.id}
          className="absolute bottom-0 animate-lantern-rise"
          style={{
            left: `${l.left}%`,
            animationDelay: `${l.delay}s`,
            animationDuration: `${l.duration}s`,
          }}
        >
          <div
            className="rounded-t-full rounded-b-lg relative"
            style={{
              width: l.size,
              height: l.size * 1.3,
              background:
                "linear-gradient(180deg, var(--color-accent-light), var(--color-accent))",
              boxShadow: "0 0 20px var(--color-accent)",
            }}
          >
            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-1.5 rounded-full bg-yellow-900/50" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-black/15 rounded-b-lg" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * FinaleOverlay — Full-screen grand finale: fireworks, lanterns,
 * animated title, heartfelt message. Music starts automatically.
 */
export default function FinaleOverlay({ onClose, onRequestMusic }) {
  const [showMessage, setShowMessage] = useState(false);
  const stopRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    stopRef.current = startFireworksLoop(undefined, 90000);
    const t = setTimeout(() => setShowMessage(true), 1200);
    if (config.music.autoPlayOnFinale) onRequestMusic?.();

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      stopRef.current?.();
      clearTimeout(t);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onRequestMusic, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[300] bg-gradient-to-b from-[#1a0633] via-[#240b3d] to-[#0b0014] overflow-hidden flex flex-col items-center justify-center px-5 text-center text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Grand Birthday Finale"
    >
      <FloatingLanterns />

      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            "radial-gradient(circle at 50% 40%, var(--color-primary), transparent 65%)",
        }}
      />

      {/* Close button */}
      <button
        onClick={onClose}
        aria-label="Close celebration"
        className="absolute top-5 right-5 sm:top-8 sm:right-8 w-11 h-11 rounded-full bg-white/15 backdrop-blur border border-white/20 grid place-items-center text-white hover:scale-110 hover:bg-white/25 transition-all z-20"
      >
        ✕
      </button>

      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, ease: [0.34, 1.56, 0.64, 1] }}
            className="relative z-10 max-w-2xl"
          >
            <motion.h2
              className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl bg-gradient-to-r from-purple-300 via-pink-300 to-yellow-200 bg-clip-text text-transparent mb-7 leading-tight"
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            >
              {config.finale.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.9 }}
              className="text-base sm:text-lg md:text-xl text-white/90 leading-relaxed px-2"
            >
              {config.finale.message}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.9 }}
              className="mt-7 font-display text-lg sm:text-2xl text-pink-200"
            >
              {config.finale.signature}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="mt-2 text-xs sm:text-sm text-white/50 tracking-wide"
            >
              — {config.fromName}
            </motion.p>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.0 }}
              onClick={onClose}
              className="mt-10 px-7 py-3 rounded-full bg-white/15 backdrop-blur border border-white/20 text-sm text-white/85 hover:text-white hover:bg-white/25 active:scale-95 transition-all"
            >
              Return to celebration ✨
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating emoji accents */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {["🎊", "🎉", "🥳", "💜", "✨", "🌟"].map((e, i) => (
          <motion.span
            key={i}
            className="absolute text-3xl sm:text-4xl"
            style={{ top: `${8 + i * 14}%`, left: `${4 + i * 16}%` }}
            animate={{ y: [0, -22, 0], rotate: [0, 12, -12, 0] }}
            transition={{
              duration: 4.5 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {e}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
