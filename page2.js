const candleGroup = document.getElementById('candleGroup');
const flame = candleGroup.querySelector('.candle-flame');
const makeWishText = document.getElementById('makeWishText');
const birthdayMessage = document.getElementById('birthdayMessage');
const continueBtn = document.getElementById('continueBtn');

let blownOut = false;

candleGroup.addEventListener('click', () => {
  if (blownOut) return;
  blownOut = true;

  // Fade out "Make a wish..." text
  makeWishText.style.opacity = 0;

  // Blow out flame animation
  flame.classList.add('flame-blown');

  // Confetti burst
  confetti({
    particleCount: 300,
    spread: 120,
    origin: { y: 0.6 }
  });

  // Show birthday message & continue button after flame animation
  setTimeout(() => {
    birthdayMessage.style.opacity = 1;
    continueBtn.style.display = 'inline-block';
  }, 1100);
});

// Redirect to page3 when clicking Continue
continueBtn.addEventListener('click', () => {
  // Go to page 3
  window.location.href = 'page3.html';
});


// Create many twinkling stars randomly on page load
const STAR_COUNT = 70;
for(let i = 0; i < STAR_COUNT; i++) {
  const star = document.createElement('div');
  star.classList.add('star');
  const size = Math.random() * 2 + 1; // 1 to 3 px
  star.style.width = `${size}px`;
  star.style.height = `${size}px`;
  star.style.top = `${Math.random() * 100}vh`;
  star.style.left = `${Math.random() * 100}vw`;
  star.style.animationDuration = (Math.random() * 2 + 1) + 's';
  star.style.animationDelay = (Math.random() * 3) + 's';
  document.body.appendChild(star);
}
