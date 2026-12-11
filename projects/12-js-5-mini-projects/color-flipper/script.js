const colors = ["tomato", "gold", "mediumseagreen", "dodgerblue", "orchid", "coral", "teal"];
const hexDigits = "0123456789ABCDEF";

const colorName = document.querySelector("#color-name");
const flipButton = document.querySelector("#flip");
const hexButton = document.querySelector("#random-hex");

let currentIndex = -1;

function setColor(color) {
  document.body.style.backgroundColor = color;
  colorName.textContent = color;
}

function flipColor() {
  let index = Math.floor(Math.random() * colors.length);
  while (index === currentIndex) {
    index = Math.floor(Math.random() * colors.length);
  }
  currentIndex = index;
  setColor(colors[index]);
}

function randomHex() {
  let hex = "#";
  for (let i = 0; i < 6; i++) {
    hex += hexDigits[Math.floor(Math.random() * 16)];
  }
  setColor(hex);
}

flipButton.addEventListener("click", flipColor);
hexButton.addEventListener("click", randomHex);
