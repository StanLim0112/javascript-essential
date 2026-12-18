# Simple calculator: my answers

## 1. What did the result paragraph show for each test of Part 1?

| Numbers | Button | Result |
| --- | --- | --- |
| `10` and `5` | Add | `15` |
| `10` and `5` | Subtract | `5` |
| `10` and `5` | Multiply | `50` |
| `10` and `5` | Divide | `2` |
| `1.5` and `2` | Multiply | `3` |
| `-4` and `3` | Add | `-1` |
| (empty) and `5` | Add | `Enter two numbers.` |
| `abc` and `5` | Subtract | `Enter two numbers.` |
| `8` and `0` | Divide | `Cannot divide by zero.` |
| `0` and `8` | Divide | `0` |

## 2. What did the boxes and the result paragraph show after each of the six actions in "Extra rules"?

| Action | First box | Second box | Result |
| --- | --- | --- | --- |
| Type `7` and `2`, press `Enter` in `#second-number` | `7` | `2` | `9` |
| Click Divide | `7` | `2` | `3.5` |
| Click Clear | | | |
| Click Multiply | | | `Enter two numbers.` |
| Type `6` in `#first-number` only, press `Enter` in `#first-number` | `6` | | `Enter two numbers.` |
| Type `3` in `#second-number`, press `Enter` there | `6` | `3` | `9` |

## 3. A classmate's Add button shows `105` for `10` and `5`. What is wrong? What do they change?

```js
addButton.addEventListener("click", function () {
  const sum = add(firstNumberInput.value, secondNumberInput.value);
  result.textContent = sum;
});
```

Their code passes `firstNumberInput.value` and `secondNumberInput.value` directly as strings into `add`, so `+` concatenates `"10"` and `"5"` into `"105"` instead of adding numbers. They should trim and convert both values with `Number()` (and reject empty strings) before calling `add`.

## 4. A classmate checks the input with the line below, after they convert both boxes with `Number()`. Which tests of Part 1 give a wrong result with their check? What do those tests show, and why?

```js
if (Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
  result.textContent = "Enter two numbers.";
  return;
}
```

The `(empty) and 5` Add test gives the wrong result, showing `5` instead of `Enter two numbers.`. `Number("")` coerces an empty string to `0` rather than `NaN`, so `Number.isNaN(firstNumber)` is `false` and the guard lets `add(0, 5)` run.
