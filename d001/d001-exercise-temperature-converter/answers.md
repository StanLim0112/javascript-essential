# Temperature converter: my answers

## 1. What was the output of the required tests, before the extra rules?
|Call|Output|
|---|---|
|temperatureConverter(30, "C")|86
|temperatureConverter(90, "F")|32.2222
|temperatureConverter(0, "C")|32
|temperatureConverter(10, "K")|null

## 2. What was the output of the six calls in "Extra rules"?
|Call|Output|
|---|---|
|console.log(temperatureConverter(100, "c"));|212.00|
|console.log(temperatureConverter(-40, "f"));|-40.00|
|console.log(temperatureConverter(-273.15, "C"));|-459.67|
|console.log(temperatureConverter(-273.16, "C"));|null|
|console.log(temperatureConverter(-460, "F"));|null|
|console.log(temperatureConverter("30", "C"));|null|

## 3. A classmate's version gives 86 for `temperatureConverter(30, "C")`, but a wrong result for `temperatureConverter(90, "F")`. What does it return, and which line is wrong? Why is the first formula correct without brackets?

```js
function temperatureConverter(temperature, unit) {
  if (unit === "C") {
    return temperature * 9 / 5 + 32;
  }
  if (unit === "F") {
    return temperature - 32 * 5 / 9;
  }
  return null;
}
```
What it returns: 72.22222222222223 (instead of 32.22).

Wrong line: return temperature - 32 * 5 / 9; — needs brackets: (temperature - 32) * 5 / 9.

Why: * and / run before + and -. Without brackets, 32 * 5 / 9 runs before subtracting from 90. The first formula (temperature * 9 / 5 + 32) already needs * and / to run left-to-right before + 32, so no brackets are needed.

## 4. Why is 0 a valid input for your function, but not for the shop function below?

Your function accepts a temperature of 0: `temperatureConverter(0, "C")` returns 32.

The function below calculates what a customer pays in an online shop. `unitPrice` is the price
of one item, and `quantity` is the number of items in the order. Delivery costs RM5, and it is
free when the order is RM50 or more. For a quantity of 0, the function returns `null`, not a
price.

```js
function calculateOrderTotal(unitPrice, quantity) {
  if (quantity <= 0) {
    return null;
  }

  const subtotal = unitPrice * quantity;

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```

Both functions get the number 0. Explain why 0 is a real input for one function, and why the
other function rejects it.

 Ans: In temperatureConverter, 0 °C is a valid, real-world temperature (the freezing point of water), so converting it to 32 °F makes sense. In calculateOrderTotal, however, a quantity of 0 means no items are being purchased or delivered, so the guard clause rejects it with null instead of charging RM5 delivery for an empty order.
