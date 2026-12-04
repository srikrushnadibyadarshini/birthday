import { useEffect, useState } from "react";

/**
 * useMediaQuery
 * Lightweight responsive helper so components can branch behavior
 * (e.g. disable custom cursor on touch/mobile devices).
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = (e) => setMatches(e.matches);
    mq.addEventListener("change", handler);
    setMatches(mq.matches);
    return () => mq.removeEventListener("change", handler);
  }, [query]);

  return matches;
}

export const useIsDesktop = () => useMediaQuery("(min-width: 901px) and (pointer: fine)");
export const useIsTouch = () => useMediaQuery("(pointer: coarse)");
export const usePrefersReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");
