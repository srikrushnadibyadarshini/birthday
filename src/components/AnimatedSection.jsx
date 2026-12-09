import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "../hooks/useInView.js";

/**
 * AnimatedSection — wraps a page section with a smooth fade-in-up reveal
 * on scroll. Also provides section padding and a centered max-width layout.
 */
export default function AnimatedSection({ id, children, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.08 });

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 45 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`py-20 sm:py-28 px-4 sm:px-6 scroll-mt-20 ${className}`}
    >
      {children}
    </motion.section>
  );
}

/**
 * SectionHeading — consistent eyebrow + title + optional subtitle pattern.
 */
export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center mb-14">
      {eyebrow && (
        <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-themed-muted mb-3 font-medium">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl gradient-text leading-tight">
        {title}
      </h2>
      <div className="section-sep mt-5" />
      {subtitle && (
        <p className="text-sm sm:text-base text-themed-muted max-w-md mx-auto -mt-4">{subtitle}</p>
      )}
    </div>
  );
}
