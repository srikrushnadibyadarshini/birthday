import { useEffect, useRef, useState } from "react";
import { useIsDesktop } from "../hooks/useMediaQuery.js";

/**
 * CursorEffects — Custom animated cursor: a sharp dot + soft trailing glow.
 * Active only on desktop/laptop with a fine pointer; hidden on touch devices.
 */
export default function CursorEffects() {
  const isDesktop = useIsDesktop();
  const dotRef = useRef(null);
  const glowRef = useRef(null);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (!isDesktop) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let glowX = mouseX;
    let glowY = mouseY;
    let raf;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setHidden(false);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px,${mouseY}px,0)`;
      }
    };
    const onDown = () => dotRef.current?.classList.add("scale-150");
    const onUp   = () => dotRef.current?.classList.remove("scale-150");
    const onLeave = () => setHidden(true);

    const animateGlow = () => {
      glowX += (mouseX - glowX) * 0.11;
      glowY += (mouseY - glowY) * 0.11;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowX}px,${glowY}px,0)`;
      }
      raf = requestAnimationFrame(animateGlow);
    };

    window.addEventListener("mousemove",  onMove,  { passive: true });
    window.addEventListener("mousedown",  onDown);
    window.addEventListener("mouseup",    onUp);
    window.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(animateGlow);

    return () => {
      window.removeEventListener("mousemove",  onMove);
      window.removeEventListener("mousedown",  onDown);
      window.removeEventListener("mouseup",    onUp);
      window.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <>
      {/* Trailing glow */}
      <div
        ref={glowRef}
        className={`fixed top-0 left-0 z-[150] w-12 h-12 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${
          hidden ? "opacity-0" : "opacity-55"
        }`}
        style={{
          background: "radial-gradient(circle, var(--color-primary-light) 0%, transparent 70%)",
          filter: "blur(7px)",
          willChange: "transform",
        }}
        aria-hidden="true"
      />
      {/* Sharp core dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 z-[151] w-3 h-3 rounded-full bg-accent pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-[opacity,transform] duration-150 ${
          hidden ? "opacity-0" : "opacity-90"
        }`}
        style={{ willChange: "transform", boxShadow: "0 0 10px var(--color-accent)" }}
        aria-hidden="true"
      />
    </>
  );
}
