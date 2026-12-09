import config from "../config/config.js";

/**
 * Footer — simple bottom bar with name, hearts, and attribution.
 */
export default function Footer() {
  return (
    <footer className="py-10 px-6 text-center border-t border-themed">
      <p className="text-sm text-themed-muted font-light">
        Made with{" "}
        <span className="text-secondary" aria-label="love">
          💜
        </span>{" "}
        for{" "}
        <span className="text-themed font-medium">{config.name}</span>
        {" "}·{" "}
        <span>{config.fromName}</span>
      </p>
      <p className="mt-2 text-xs text-themed-muted opacity-75 tracking-wide">
        🎂 Happy Birthday — may every day sparkle ✨
      </p>
    </footer>
  );
}
