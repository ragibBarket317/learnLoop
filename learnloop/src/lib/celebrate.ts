import confetti from "canvas-confetti";

const COLORS = ["#2f44c9", "#ffe15a", "#1f9d63", "#8b98ff"];

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function celebrateLesson() {
  if (prefersReducedMotion()) return;

  confetti({
    particleCount: 60,
    spread: 60,
    origin: { y: 0.7 },
    colors: COLORS,
  });
}

export function celebrateMilestone() {
  if (prefersReducedMotion()) return;

  confetti({
    particleCount: 160,
    spread: 100,
    startVelocity: 45,
    origin: { y: 0.6 },
    colors: COLORS,
  });
}
