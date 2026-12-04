import { useEffect, useState } from "react";

/**
 * useInView
 * Tiny IntersectionObserver wrapper. Returns true once the element has
 * entered the viewport (and, optionally, stays reactive if `once` is false).
 * Powers all the "fade/slide in on scroll" section reveals.
 */
export function useInView(ref, { threshold = 0.2, once = true, rootMargin = "0px" } = {}) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref?.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold, once, rootMargin]);

  return inView;
}
