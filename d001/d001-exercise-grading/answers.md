# Grading system: my answers

## 1. What was the output of the required tests, before the extra rules?
- `A`
- `B`
- `B`
- `C`
- `C`
- `D`
- `D`
- `F`
- `null`
- `null`
- `null`

## 2. What was the output of the six calls in "Extra rules"?
- `Score 95: A+`
- `Score 94.5: A`
- `Score 89.5: B`
- `Score 59.5: F`
- `null`
- `null`

## 3. A classmate wrote the checks from the lowest grade up. Which grades can this function return? Give one score that gets a wrong grade, and explain why.

```js
function determineGrade(score) {
  if (score >= 60) {
    return "D";
  }
  if (score >= 70) {
    return "C";
  }
  if (score >= 80) {
    return "B";
  }
  if (score >= 90) {
    return "A";
  }
  return "F";
}
```

- Grade it can return: It can only return `"D"` and `"F"` (the branches for `"C"`, `"B"`, and `"A"` can never be reached).
- Example: A score of `95` returns `"D"` instead of `"A"`.
- Why: JavaScript checks `if` statements from top to bottom and stops at the first `return`. Because `95 >= 60` is `true`, the very first `if` condition matches and immediately returns `"D"` before the function ever reaches `score >= 70`, `score >= 80`, or `score >= 90`.