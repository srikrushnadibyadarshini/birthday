import confetti from "canvas-confetti";

/**
 * Celebration effects, all built on top of canvas-confetti.
 * Centralized here so every component fires consistent, tuned bursts
 * instead of re-implementing particle config inline.
 */

const defaultColors = ["#a855f7", "#f472b6", "#facc15", "#ffffff", "#c084fc"];

export function fireConfettiBurst(colors = defaultColors) {
  confetti({
    particleCount: 120,
    spread: 80,
    startVelocity: 45,
    origin: { y: 0.6 },
    colors,
    scalar: 1,
    ticks: 200,
  });
}

export function fireConfettiSide(colors = defaultColors) {
  confetti({
    particleCount: 60,
    angle: 60,
    spread: 55,
    origin: { x: 0, y: 0.8 },
    colors,
  });
  confetti({
    particleCount: 60,
    angle: 120,
    spread: 55,
    origin: { x: 1, y: 0.8 },
    colors,
  });
}

/**
 * fireworksLoop
 * Returns a cleanup function. Launches randomized firework bursts at
 * intervals for a cinematic grand-finale effect. Caller is responsible for
 * invoking the returned stop() function on unmount.
 */
export function startFireworksLoop(colors = defaultColors, durationMs = 9000) {
  const end = Date.now() + durationMs;
  let frameId;

  const randomInRange = (min, max) => Math.random() * (max - min) + min;

  const frame = () => {
    const timeLeft = end - Date.now();
    if (timeLeft <= 0) return;

    confetti({
      particleCount: 3,
      startVelocity: 35,
      spread: 360,
      ticks: 100,
      origin: {
        x: randomInRange(0.1, 0.9),
        y: randomInRange(0.1, 0.5),
      },
      colors,
      shapes: ["circle"],
      scalar: randomInRange(0.8, 1.4),
    });

    frameId = requestAnimationFrame(frame);
  };

  frameId = requestAnimationFrame(frame);

  // Periodic bigger bursts layered on top of the continuous sparkle
  const burstInterval = setInterval(() => {
    fireConfettiBurst(colors);
  }, 1400);

  return function stop() {
    cancelAnimationFrame(frameId);
    clearInterval(burstInterval);
  };
}

export function fireConfettiCannon(originY = 0.5, colors = defaultColors) {
  confetti({
    particleCount: 200,
    spread: 100,
    startVelocity: 55,
    origin: { y: originY },
    colors,
    gravity: 0.9,
    scalar: 1.1,
    ticks: 250,
  });
}
