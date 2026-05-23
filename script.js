'use strict';

let secret = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let high = Number(localStorage.getItem('highScore')) || 0;

const numBox = document.getElementById('numBox');
const guessInput = document.getElementById('guessInput');
const msgBox = document.getElementById('msgBox');
const scoreEl = document.getElementById('scoreVal');
const highEl = document.getElementById('highVal');
const hintFill = document.getElementById('hintFill');

highEl.textContent = high;
scoreEl.textContent = score;
hintFill.style.width = '100%';
hintFill.style.background = '#1D9E75';

function setMsg(m) {
  msgBox.textContent = m;
}

function updateScore() {
  scoreEl.textContent = score;
  hintFill.style.width = (score / 20) * 100 + '%';
  hintFill.style.background =
    score > 10 ? '#1D9E75' : score > 5 ? '#EF9F27' : '#D85A30';
}

document.getElementById('checkBtn').addEventListener('click', () => {
  const g = Number(guessInput.value);

  if (!g || g < 1 || g > 20) {
    setMsg('Enter a number 1–20!');
    return;
  }

  if (g === secret) {
    setMsg('Correct! You got it!');
    numBox.textContent = secret;
    numBox.className = 'number-box win';
    if (score > high) {
      high = score;
      highEl.textContent = high;
      localStorage.setItem('highScore', high);
    }
  } else if (score > 1) {
    setMsg(g > secret ? 'Too high! Try lower.' : 'Too low! Try higher.');
    score--;
    updateScore();
    numBox.classList.add('lose');
    setTimeout(() => (numBox.className = 'number-box'), 300);
  } else {
    setMsg('Game over! The number was ' + secret + '.');
    score = 0;
    updateScore();
    numBox.textContent = secret;
    numBox.className = 'number-box lose';
  }

  guessInput.value = '';
});

document.getElementById('againBtn').addEventListener('click', () => {
  secret = Math.trunc(Math.random() * 20) + 1;
  score = 20;
  numBox.textContent = '?';
  numBox.className = 'number-box';
  setMsg('Start guessing...');
  guessInput.value = '';
  updateScore();
});

guessInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('checkBtn').click();
});
