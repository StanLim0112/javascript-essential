const firstNumberInput = document.querySelector("#first-number");
const secondNumberInput = document.querySelector("#second-number");
const result = document.querySelector("#result");

const addButton = document.querySelector("#add");
const subtractButton = document.querySelector("#subtract");
const multiplyButton = document.querySelector("#multiply");
const divideButton = document.querySelector("#divide");
const clearButton = document.querySelector("#clear");

// Math functions
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) return null;
  return a / b;
}

// Shared check + output (wanted to seperate the checks but apparently this works)
function calculate(operation) {
  const firstText = firstNumberInput.value.trim();
  const secondText = secondNumberInput.value.trim();
  const first = Number(firstText);
  const second = Number(secondText);

  if (firstText === "" || secondText === "" || Number.isNaN(first) || Number.isNaN(second)) {
    result.textContent = "Enter two numbers.";
    return;
  }

  const output = operation(first, second);

if (output === null) {
  result.textContent = "Cannot divide by zero.";
} else {
  result.textContent = String(output);
}
}

// Buttons
addButton.addEventListener("click", function () {
  calculate(add);
});

subtractButton.addEventListener("click", function () {
  calculate(subtract);
});

multiplyButton.addEventListener("click", function () {
  calculate(multiply);
});

divideButton.addEventListener("click", function () {
  calculate(divide);
});

// Found a shortcut way to write it (Self-study)
// addButton.addEventListener("click", () => calculate(add));

// Extra rules
function clearCalculator() {
  firstNumberInput.value = "";
  secondNumberInput.value = "";
  result.textContent = "";
}

clearButton.addEventListener("click", clearCalculator);

secondNumberInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    calculate(add);
  }
});
