import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import config from "../../config/config.js";
import { useCelebration } from "../../context/CelebrationContext.jsx";
import { fireConfettiBurst } from "../../utils/celebrationEffects.js";

function buildDeck(emojis) {
  const pairs = emojis.flatMap((emoji, idx) => [
    { id: `${idx}-a`, emoji, key: idx },
    { id: `${idx}-b`, emoji, key: idx },
  ]);
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return pairs.map((card, position) => ({ ...card, position }));
}

export default function MemoryGame() {
  const { completeMemoryGame, memoryGameComplete } = useCelebration();
  const emojis = config.activities.memoryGameEmojis;

  const [deck, setDeck] = useState(() => buildDeck(emojis));
  const [flipped, setFlipped] = useState([]);
  const [matchedKeys, setMatchedKeys] = useState(() => new Set());
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const flipTimerRef = useRef(null);

  const totalPairs = emojis.length;
  const isComplete = matchedKeys.size === totalPairs || memoryGameComplete;

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
    };
  }, []);

  const handleFlip = (card) => {
    if (locked) return;
    if (flipped.includes(card.position)) return;
    if (matchedKeys.has(card.key)) return;
    if (flipped.length === 2) return;

    const next = [...flipped, card.position];
    setFlipped(next);

    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [fp, sp] = next;
      const first = deck.find((c) => c.position === fp);
      const second = deck.find((c) => c.position === sp);
      if (first.key === second.key) {
        setMatchedKeys((prev) => new Set(prev).add(first.key));
        setFlipped([]);
      } else {
        setLocked(true);
        flipTimerRef.current = setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 800);
      }
    }
  };

  useEffect(() => {
    if (matchedKeys.size === totalPairs && !memoryGameComplete) {
      fireConfettiBurst();
      const t = setTimeout(() => completeMemoryGame(), 600);
      return () => clearTimeout(t);
    }
  }, [matchedKeys.size, totalPairs, memoryGameComplete, completeMemoryGame]);

  const resetGame = () => {
    if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
    setDeck(buildDeck(emojis));
    setFlipped([]);
    setMatchedKeys(new Set());
    setMoves(0);
    setLocked(false);
  };

  return (
    <div>
      <AnimatePresence mode="wait">
        {!isComplete ? (
          <motion.div
            key="game"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <p className="text-center text-xs sm:text-sm text-themed-muted mb-6">
              Matched {matchedKeys.size}/{totalPairs} pairs · {moves} moves
            </p>
            <div className="grid grid-cols-4 gap-2.5 sm:gap-3 max-w-sm mx-auto">
              {deck.map((card) => {
                const isFaceUp =
                  flipped.includes(card.position) || matchedKeys.has(card.key);
                const isMatched = matchedKeys.has(card.key);
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleFlip(card)}
                    aria-label={
                      isFaceUp
                        ? `Card showing ${card.emoji}`
                        : "Hidden card, tap to flip"
                    }
                    className="relative aspect-square [perspective:700px]"
                    disabled={locked && !isFaceUp}
                  >
                    <motion.div
                      className="absolute inset-0 rounded-xl sm:rounded-2xl flip-card-inner"
                      animate={{ rotateY: isFaceUp ? 180 : 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                      {/* Back */}
                      <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-br from-primary to-primary-dark grid place-items-center text-xl sm:text-2xl text-white/80 shadow-lg flip-card-face select-none">
                        ?
                      </div>
                      {/* Front */}
                      <div
                        className={`absolute inset-0 rounded-xl sm:rounded-2xl glass grid place-items-center text-2xl sm:text-3xl flip-card-face select-none ${
                          isMatched ? "ring-2 ring-emerald-400/70" : ""
                        }`}
                        style={{ transform: "rotateY(180deg)" }}
                      >
                        {card.emoji}
                      </div>
                    </motion.div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            className="glass rounded-3xl p-10 sm:p-14 text-center"
          >
            <p className="text-5xl mb-5">🧠🎉</p>
            <p className="font-display text-2xl sm:text-3xl font-semibold gradient-text mb-3">
              Perfect Match!
            </p>
            <p className="text-themed-secondary mb-6 text-base">
              {moves > 0
                ? `Solved in ${moves} moves — impressive!`
                : "Activity complete — great job!"}
            </p>
            <button
              onClick={resetGame}
              className="text-sm text-themed-muted underline underline-offset-4 hover:text-themed transition-colors"
            >
              Play again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
