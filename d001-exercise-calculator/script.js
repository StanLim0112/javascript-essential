function basicCalculator(firstNumber, secondNumber, operation) {
  // Return a number for a supported operation or null for an invalid case.
  let total;
  if (operation !== "add" && operation !== "subtract" && operation !== "multiply" && operation !== "divide" && operation !== "average") {
    total = "Unknown operation";
  }

  if (operation === "add") {
    total = firstNumber + secondNumber;
  }

  if (operation === "subtract") {
    total = firstNumber - secondNumber;
  }

  if (operation === "multiply") {
    total = firstNumber * secondNumber;
  }

  if (operation === "divide" && secondNumber !== 0) {
    total = firstNumber / secondNumber;
  } else if (operation === "divide" && secondNumber === 0) {
    total = "Cannot divide by zero";
    // return null;
  }

  if (operation === "average") {
    total = (firstNumber + secondNumber) / 2;
  }

  return total;
}

console.log(basicCalculator(10, 5, "add")); // Expected: 15
console.log(basicCalculator(10, 5, "subtract")); // Expected: 5
console.log(basicCalculator(10, 5, "multiply")); // Expected: 50
console.log(basicCalculator(10, 5, "divide")); // Expected: 2
console.log(basicCalculator(10, 0, "divide")); // Expected: null
console.log(basicCalculator(10, 5, "power")); // Expected: null

console.log(basicCalculator(10, 5, "average"));
console.log(basicCalculator(10, 0, "average"));
console.log(basicCalculator(10, 0, "divide"));
console.log(basicCalculator(10, 5, "power"));
console.log(basicCalculator(10, 5, "Add"));


