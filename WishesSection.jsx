import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import config from "../config/config.js";
import { useInView } from "../hooks/useInView.js";
import AnimatedSection, { SectionHeading } from "./AnimatedSection.jsx";

/**
 * TypingText — Types out a message letter-by-letter when scrolled into view.
 */
function TypingText({ text, speed = 15, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.3 });
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView || done) return;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(id);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(id);
  }, [inView, text, speed, done]);

  const skipTyping = () => {
    setDisplayed(text);
    setDone(true);
  };

  return (
    <div ref={ref} onClick={!done ? skipTyping : undefined} className={!done ? "cursor-pointer" : ""}>
      <p className={className}>
        {displayed}
        {!done && (
          <span className="inline-block w-[2px] h-[1.1em] bg-accent ml-0.5 animate-pulse align-middle rounded" />
        )}
      </p>
      {!done && inView && (
        <p className="mt-3 text-right text-xs text-themed-muted opacity-70">
          Tap card to read instantly
        </p>
      )}
    </div>
  );
}

export default function WishesSection() {
  return (
    <AnimatedSection id="wishes" className="max-w-3xl mx-auto">
      <SectionHeading eyebrow="A message for you" title="Words From the Heart" />

      <div className="glass rounded-3xl p-7 sm:p-11 shadow-2xl relative overflow-hidden">
        {/* Decorative corner sparkle */}
        <div
          className="absolute -top-6 -right-6 w-32 h-32 rounded-full opacity-15 pointer-events-none"
          style={{ background: "radial-gradient(circle, var(--color-accent), transparent 70%)" }}
        />
        <TypingText
          text={config.birthdayMessage}
          speed={15}
          className="font-body text-base sm:text-lg md:text-xl leading-relaxed text-themed-secondary min-h-[140px]"
        />
      </div>

      {/* Mini wish cards grid */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {config.miniWishes.map((wish, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -5, scale: 1.03 }}
            className="glass rounded-2xl p-5 text-sm sm:text-base text-themed-secondary font-medium cursor-default leading-relaxed"
          >
            {wish}
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  );
}
