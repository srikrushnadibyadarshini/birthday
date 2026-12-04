import { createContext, useContext, useMemo, useState, useCallback } from "react";

const CelebrationContext = createContext(null);

/**
 * CelebrationProvider
 * Tracks completion of the two interactive mini-games. Once both are
 * complete, `allComplete` flips true, which unlocks the Surprise Gift
 * section and ultimately the Grand Finale.
 */
export function CelebrationProvider({ children }) {
  const [balloonsComplete, setBalloonsComplete] = useState(false);
  const [memoryGameComplete, setMemoryGameComplete] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);
  const [finaleUnlocked, setFinaleUnlocked] = useState(false);

  const completeBalloons = useCallback(() => setBalloonsComplete(true), []);
  const completeMemoryGame = useCallback(() => setMemoryGameComplete(true), []);
  const openGift = useCallback(() => setGiftOpened(true), []);
  const unlockFinale = useCallback(() => setFinaleUnlocked(true), []);

  const allActivitiesComplete = balloonsComplete && memoryGameComplete;

  const value = useMemo(
    () => ({
      balloonsComplete,
      memoryGameComplete,
      giftOpened,
      finaleUnlocked,
      allActivitiesComplete,
      completeBalloons,
      completeMemoryGame,
      openGift,
      unlockFinale,
    }),
    [
      balloonsComplete,
      memoryGameComplete,
      giftOpened,
      finaleUnlocked,
      allActivitiesComplete,
      completeBalloons,
      completeMemoryGame,
      openGift,
      unlockFinale,
    ]
  );

  return <CelebrationContext.Provider value={value}>{children}</CelebrationContext.Provider>;
}

export function useCelebration() {
  const ctx = useContext(CelebrationContext);
  if (!ctx) throw new Error("useCelebration must be used within CelebrationProvider");
  return ctx;
}
