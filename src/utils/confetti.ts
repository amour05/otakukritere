import confetti from 'canvas-confetti';

export function fireVictoryConfetti() {
  const duration = 2.5 * 1000;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: ['#4648d4', '#8127cf', '#006c49', '#f59e0b']
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: ['#4648d4', '#8127cf', '#006c49', '#f59e0b']
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };

  frame();
}

export function fireCorrectBurst() {
  confetti({
    particleCount: 45,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#10b981', '#4648d4', '#6063ee', '#8127cf']
  });
}
