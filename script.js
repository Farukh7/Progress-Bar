// SINGLE SOURCE OF TRUTH
const state = {
  progress: 0,
  intervalId: null,
  isRunning: false,
};

// DOM references
const progressEl = document.getElementById("progress");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

// RENDER FUNCTION
function render() {
  progressEl.style.width = state.progress + "%";

  startBtn.disabled = state.isRunning;
  stopBtn.disabled = !state.isRunning;

  startBtn.classList.toggle("opacity-50", state.isRunning);
  stopBtn.classList.toggle("cursor-not-allowed", !state.isRunning);
  stopBtn.classList.toggle("text-gray-400", !state.isRunning);
}

// START
function startProgress() {
  if (state.isRunning) return;

  state.isRunning = true;

  state.intervalId = setInterval(() => {
    if (state.progress >= 100) {
      stopProgress();
      return;
    }
    state.progress += 1;
    render();
  }, 100);

  render();
}

// STOP
function stopProgress() {
  clearInterval(state.intervalId);
  state.intervalId = null;
  state.isRunning = false;
  render();
}

// RESET
function resetProgress() {
  stopProgress();
  state.progress = 0;
  render();
}

// EVENT LISTENERS
startBtn.addEventListener("click", startProgress);
stopBtn.addEventListener("click", stopProgress);
resetBtn.addEventListener("click", resetProgress);

// Initial render
render();
