function confettiFromSide(side) {
  const originX = side === 'left' ? 0.15 : 0.85;
  const angle = side === 'left' ? 60 : 120; // confetti shooting diagonally

  confetti({
    particleCount: 200,
    spread: 70,
    angle: angle,
    origin: { x: originX, y: 0.75 },
  });
}

window.addEventListener('load', () => {
  confettiFromSide('left');
  confettiFromSide('right');
});

document.getElementById('stepInsideBtn').addEventListener('click', () => {
  // No confetti here — just navigate to page2.html
  window.location.href = 'page2.html';
});
