import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import config from "../config/config.js";
import AnimatedSection, { SectionHeading } from "./AnimatedSection.jsx";

/**
 * GallerySection — Responsive photo mosaic grid with lightbox, prev/next nav,
 * fallback tiles if an image fails to load, and keyboard (Esc / Arrows) navigation.
 */
export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [failedSrcs, setFailedSrcs] = useState(() => new Set());
  const photos = config.photos;

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(
    (e) => {
      e?.stopPropagation();
      setActiveIndex((i) => (i + 1) % photos.length);
    },
    [photos.length]
  );
  const prev = useCallback(
    (e) => {
      e?.stopPropagation();
      setActiveIndex((i) => (i - 1 + photos.length) % photos.length);
    },
    [photos.length]
  );

  const handleImageError = (index) => {
    setFailedSrcs((prevSet) => {
      const updated = new Set(prevSet);
      updated.add(index);
      return updated;
    });
  };

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = "hidden";
    const handler = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handler);
    };
  }, [activeIndex, close, next, prev]);

  return (
    <AnimatedSection id="gallery" className="max-w-5xl mx-auto">
      <SectionHeading
        eyebrow="Memory lane"
        title="Moments Worth Celebrating"
        subtitle="Tap any photo for a closer look."
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        {photos.map((photo, i) => {
          const isFailed = failedSrcs.has(i);
          return (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.88 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveIndex(i)}
              className={`relative overflow-hidden rounded-2xl group focus-visible:ring-2 focus-visible:ring-accent bg-primary/20 ${
                i === 0
                  ? "col-span-2 sm:col-span-2 sm:row-span-2 aspect-video sm:aspect-auto sm:h-full"
                  : "aspect-square"
              }`}
              aria-label={`Open photo: ${photo.caption}`}
            >
              {isFailed ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-primary/40 via-secondary/30 to-surface text-center">
                  <span className="text-3xl mb-2">📸</span>
                  <span className="text-xs sm:text-sm font-medium text-white/90">
                    {photo.caption}
                  </span>
                </div>
              ) : (
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  onError={() => handleImageError(i)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              )}
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <p className="absolute bottom-3 left-3 right-3 text-white text-xs sm:text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-left leading-snug">
                {photo.caption}
              </p>
              {/* Frame glow */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10 group-hover:ring-white/30 transition-all duration-300" />
            </motion.button>
          );
        })}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="Photo lightbox"
          >
            {/* Close */}
            <button
              onClick={close}
              aria-label="Close photo viewer"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 backdrop-blur border border-white/20 grid place-items-center text-white hover:scale-110 hover:bg-white/25 transition-all z-10"
            >
              ✕
            </button>
            {/* Prev */}
            <button
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/15 backdrop-blur border border-white/20 grid place-items-center text-white hover:scale-110 hover:bg-white/25 transition-all text-2xl font-light z-10"
            >
              ‹
            </button>
            {/* Photo */}
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full px-8 sm:px-14"
            >
              {failedSrcs.has(activeIndex) ? (
                <div className="w-full h-72 sm:h-96 rounded-2xl bg-gradient-to-br from-primary/50 to-secondary/40 flex flex-col items-center justify-center p-6 text-white">
                  <span className="text-5xl mb-3">📸</span>
                  <p className="text-lg font-medium">{photos[activeIndex].caption}</p>
                </div>
              ) : (
                <img
                  src={photos[activeIndex].src}
                  alt={photos[activeIndex].caption}
                  onError={() => handleImageError(activeIndex)}
                  className="w-full max-h-[70vh] object-contain rounded-2xl shadow-2xl mx-auto"
                />
              )}
              <p className="text-center text-white/90 mt-5 text-sm sm:text-base font-medium">
                {photos[activeIndex].caption}
              </p>
              <p className="text-center text-white/45 text-xs mt-1">
                {activeIndex + 1} / {photos.length}
              </p>
            </motion.div>
            {/* Next */}
            <button
              onClick={next}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/15 backdrop-blur border border-white/20 grid place-items-center text-white hover:scale-110 hover:bg-white/25 transition-all text-2xl font-light z-10"
            >
              ›
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatedSection>
  );
}
