const minutesInput = document.querySelector("#minutes");
const display = document.querySelector("#display");
const endsAt = document.querySelector("#ends-at");
const startButton = document.querySelector("#start");
const pauseButton = document.querySelector("#pause");
const resetButton = document.querySelector("#reset");

let intervalId = null;
let endTime = 0;
let remaining = Number(minutesInput.value) * 60 * 1000;

function format(ms) {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}

function tick() {
  remaining = endTime - Date.now();
  if (remaining <= 0) {
    remaining = 0;
    clearInterval(intervalId);
    intervalId = null;
    display.classList.add("finished");
    endsAt.textContent = "Time's up!";
  }
  display.textContent = format(remaining);
}

function start() {
  if (intervalId !== null) return;
  if (remaining <= 0) return;
  endTime = Date.now() + remaining;
  endsAt.textContent = "Ends at " + new Date(endTime).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  intervalId = setInterval(tick, 250);
}

function pause() {
  clearInterval(intervalId);
  intervalId = null;
  endsAt.textContent = "Paused";
}

function reset() {
  clearInterval(intervalId);
  intervalId = null;
  remaining = Number(minutesInput.value) * 60 * 1000;
  display.classList.remove("finished");
  display.textContent = format(remaining);
  endsAt.textContent = "";
}

startButton.addEventListener("click", start);
pauseButton.addEventListener("click", pause);
resetButton.addEventListener("click", reset);
minutesInput.addEventListener("change", reset);
