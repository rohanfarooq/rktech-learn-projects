const billInput = document.querySelector("#bill");
const tipInput = document.querySelector("#tip");
const peopleInput = document.querySelector("#people");
const calcButton = document.querySelector("#calc");
const tipOut = document.querySelector("#tip-out");
const totalOut = document.querySelector("#total-out");
const errorOut = document.querySelector("#error");

function calculate() {
  const bill = Number(billInput.value);
  const tipPercent = Number(tipInput.value);
  const people = Number(peopleInput.value);

  if (bill <= 0 || people < 1) {
    errorOut.textContent = "Enter a bill above 0 and at least 1 person.";
    return;
  }
  errorOut.textContent = "";

  const tip = bill * (tipPercent / 100);
  const total = bill + tip;

  tipOut.textContent = "$" + (tip / people).toFixed(2);
  totalOut.textContent = "$" + (total / people).toFixed(2);
}

calcButton.addEventListener("click", calculate);
