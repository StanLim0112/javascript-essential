# Basic calculator: my answers

## 1. What was the output of the required tests, before the extra rules?
|Call|Output|
|---|---|
|basicCalculator(10, 5, "add") | 15|
|basicCalculator(10, 5, "subtract") | 5|
|basicCalculator(10, 5, "multiply") | 50|
|basicCalculator(10, 5, "divide") | 2|
|basicCalculator(10, 0, "divide") | null|
|basicCalculator(10, 5, "power") | null|

## 2. What was the output of the five calls in "Extra rules"?
|Call|Output|
|---|---|
|basicCalculator(10, 5, "average") | 7.5|
|basicCalculator(10, 0, "average") | 5|
|basicCalculator(10, 0, "divide") | "Cannot divide by zero"|
|basicCalculator(10, 5, "power") | "Unknown operation"|
|basicCalculator(10, 5, "Add") | "Unknown operation"|

## 3. A classmate checks for zero first. What does `basicCalculator(10, 0, "add")` return? Is that right? Where must the check for zero go?

```js
function basicCalculator(firstNumber, secondNumber, operation) {
  if (secondNumber === 0) {
    return null;
  }
  if (operation === "add") {
    return firstNumber + secondNumber;
  }
  if (operation === "subtract") {
    return firstNumber - secondNumber;
  }
  if (operation === "multiply") {
    return firstNumber * secondNumber;
  }
  if (operation === "divide") {
    return firstNumber / secondNumber;
  }
  return null;
}
```

It returns `null`.
No, it should return `10`. Checking `secondNumber === 0` by itself rejects valid operations like `10 + 0`, `10 - 0`, and `10 * 0`.
The check for `secondNumber === 0` must only apply when `operation === "divide"`, right before performing the division (`firstNumber / secondNumber`).