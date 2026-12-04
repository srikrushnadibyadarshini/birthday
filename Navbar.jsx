import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext.jsx";
import config from "../config/config.js";

const NAV_LINKS = [
  { href: "#cake", label: "Cake" },
  { href: "#wishes", label: "Wishes" },
  { href: "#gallery", label: "Gallery" },
  { href: "#activities", label: "Games" },
  { href: "#gift", label: "Gift" },
];

/**
 * Navbar — Sticky glassmorphic top bar with section navigation,
 * animated music indicator, play/pause + mute controls, and light/dark toggle.
 */
export default function Navbar({ musicControls }) {
  const { isDark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const { isPlaying, isMuted, togglePlay, toggleMute, title } = musicControls;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 px-3 sm:px-5 transition-all duration-300 ${
        scrolled ? "py-2" : "py-3.5"
      }`}
    >
      <div
        className={`mx-auto max-w-5xl flex items-center justify-between gap-2 sm:gap-3 px-4 sm:px-6 rounded-full transition-all duration-300 ${
          scrolled ? "glass shadow-lg shadow-black/15 py-2" : "py-1.5"
        }`}
      >
        {/* Brand */}
        <a
          href="#hero"
          className="font-display font-semibold text-base sm:text-lg gradient-text whitespace-nowrap select-none"
        >
          {config.name}&apos;s Day ✨
        </a>

        {/* Desktop navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-full text-xs lg:text-sm font-medium text-themed-muted hover:text-themed hover:bg-primary/10 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Subtle animated music indicator */}
          <AnimatePresence>
            {isPlaying && (
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                title={isMuted ? `${title} (Muted)` : `Playing: ${title}`}
                className="flex items-end gap-[3px] h-5 px-1.5"
                aria-label={isMuted ? "Music muted" : "Music playing"}
              >
                {[11, 17, 9, 15].map((h, i) => (
                  <span
                    key={i}
                    className={`music-bar ${isMuted ? "!animate-none opacity-40" : ""}`}
                    style={{
                      height: isMuted ? 5 : h,
                      animationDelay: `${i * 0.15}s`,
                    }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Play / Pause */}
          <NavBtn
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause music" : "Play music"}
            title={isPlaying ? "Pause music" : "Play birthday music"}
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </NavBtn>

          {/* Mute / Unmute */}
          <NavBtn
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute music" : "Mute music"}
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? <MuteIcon /> : <VolumeIcon />}
          </NavBtn>

          {/* Theme toggle */}
          <NavBtn
            onClick={toggle}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Light mode" : "Dark mode"}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </NavBtn>

          {/* Mobile menu toggle */}
          <NavBtn
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden"
          >
            {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </NavBtn>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="md:hidden mx-auto max-w-5xl mt-2 p-2 rounded-2xl glass shadow-xl flex flex-wrap justify-center gap-1.5"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-xl text-xs font-medium text-themed-secondary hover:text-themed hover:bg-primary/15 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function NavBtn({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`w-9 h-9 sm:w-10 sm:h-10 grid place-items-center rounded-full glass hover:scale-110 active:scale-95 transition-all duration-200 text-themed ${className}`}
    >
      {children}
    </button>
  );
}

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
function PauseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
    </svg>
  );
}
function VolumeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 10v4h4l5 5V5L7 10H3zm13.5 2A4.5 4.5 0 0 0 14.5 8v8a4.5 4.5 0 0 0 2-4.5z" />
    </svg>
  );
}
function MuteIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="opacity-60">
      <path d="M3 10v4h4l5 5V5L7 10H3z" />
      <line x1="22" y1="9" x2="16" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="16" y1="9" x2="22" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-amber-400 dark:text-yellow-300">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-indigo-700 dark:text-indigo-200">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
function MenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  );
}
