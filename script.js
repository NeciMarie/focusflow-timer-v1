const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');

const startButton = document.getElementById('btn-start');
const pauseButton = document.getElementById('btn-pause');
const resetButton = document.getElementById('btn-reset');

let timeLeft = 1500;
let timerId = null;

startButton.addEventListener('click', () => {
  if (timerId !== null) return;

  timerId = setInterval(() => {
    timeLeft--;
    updateDisplay();

    if (timeLeft === 0) {
      clearInterval(timerId);
      timerId = null;
      alert('Time is up! Take a break.');
    }
  }, 1000);
});

pauseButton.addEventListener('click', () => {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
});

resetButton.addEventListener('click', () => {
  clearInterval(timerId);
  timerId = null;
  timeLeft = 1500;
  updateDisplay();
});

 function updateDisplay() {
   const minutes = Math.floor(timeLeft / 60);
   const seconds = timeLeft % 60;

 minutesDisplay.textContent = String(minutes) .padStart(2,'0');
 secondsDisplay.textContent = String(seconds) .padStart(2,'0');
 }