import { useMemo } from "react";
import { motion } from "framer-motion";

/**
 * FloatingParticles — Ambient star/dot particles that drift around the Hero.
 */
export default function FloatingParticles({ count = 32 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 2 + Math.random() * 3,
        duration: 5 + Math.random() * 7,
        delay: Math.random() * 4,
        emoji: Math.random() > 0.85 ? ["✨", "⭐", "💫"][Math.floor(Math.random() * 3)] : null,
      })),
    [count]
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p) =>
        p.emoji ? (
          <motion.span
            key={p.id}
            className="absolute text-sm select-none opacity-0"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            animate={{
              opacity: [0, 0.75, 0],
              y: [0, -30, 0],
              scale: [0.8, 1.1, 0.8],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {p.emoji}
          </motion.span>
        ) : (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-primary/50 dark:bg-white opacity-0"
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
            animate={{
              opacity: [0, 0.65, 0],
              y: [0, -20, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )
      )}
    </div>
  );
}
