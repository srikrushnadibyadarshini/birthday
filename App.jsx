import { useState, useCallback, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { CelebrationProvider, useCelebration } from "./context/CelebrationContext.jsx";
import { useMusicPlayer } from "./hooks/useMusicPlayer.js";
import config from "./config/config.js";

import LoadingScreen from "./components/LoadingScreen.jsx";
import Navbar from "./components/Navbar.jsx";
import CursorEffects from "./components/CursorEffects.jsx";
import Hero from "./components/Hero.jsx";
import CakeSection from "./components/CakeSection.jsx";
import WishesSection from "./components/WishesSection.jsx";
import GallerySection from "./components/GallerySection.jsx";
import ActivitiesSection from "./components/games/ActivitiesSection.jsx";
import GiftSection from "./components/GiftSection.jsx";
import FinaleOverlay from "./components/FinaleOverlay.jsx";
import Footer from "./components/Footer.jsx";

function AppContent() {
  const [loading, setLoading] = useState(true);
  const [finaleOpen, setFinaleOpen] = useState(false);
  const music = useMusicPlayer();
  const { unlockFinale } = useCelebration();

  useEffect(() => {
    document.title = config.siteTitle || `Happy Birthday ${config.name}`;
  }, []);

  const handleFinish = useCallback(() => setLoading(false), []);

  const openFinale = useCallback(() => {
    unlockFinale();
    setFinaleOpen(true);
  }, [unlockFinale]);

  const closeFinale = useCallback(() => setFinaleOpen(false), []);

  return (
    <>
      {/* Skip link */}
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[999] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg"
      >
        Skip to content
      </a>

      <AnimatePresence>
        {loading && <LoadingScreen onFinish={handleFinish} />}
      </AnimatePresence>

      {!loading && (
        <div className="relative min-h-screen cursor-none-desktop">
          <CursorEffects />
          <Navbar musicControls={music} />

          <main>
            <Hero musicControls={music} />
            <CakeSection />
            <WishesSection />
            <GallerySection />
            <ActivitiesSection />
            <GiftSection onUnlockFinale={openFinale} onPlayMusic={music.play} />
          </main>

          <Footer />

          <AnimatePresence>
            {finaleOpen && (
              <FinaleOverlay onClose={closeFinale} onRequestMusic={music.play} />
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <CelebrationProvider>
        <AppContent />
      </CelebrationProvider>
    </ThemeProvider>
  );
}
