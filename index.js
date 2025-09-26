const counterDisplay = document.getElementById("counter");

const incBtn = document.getElementById("increase");
const rstBtn = document.getElementById("reset");
const decBtn = document.getElementById("decrease");

let counter = 0;

incBtn.addEventListener("click", () => {
  counter++;
  updateDisplay();
});

decBtn.addEventListener("click", () => {
  counter--;
  updateDisplay();
});

rstBtn.addEventListener("click", () => {
  counter = 0;
  updateDisplay();
});

function updateDisplay() {
  counterDisplay.textContent = counter;
}
