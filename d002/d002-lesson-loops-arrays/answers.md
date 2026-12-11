# Loops and arrays: my answers

## 1. What does this code print? Why is the last line `undefined`?

```js
const prices = [12, 5];

for (let index = 0; index <= prices.length; index += 1) {
  console.log(index, prices[index]);
}
```
The last line is undefined because arrays start counting at index 0. Since prices only has 2 items (prices.length is 2), the valid indices are just 0 and 1. Because the loop uses <= instead of <, it runs one extra time when index hits 2, and since there's nothing at prices[2], JavaScript returns undefined.

## 2. This function must return the lowest price in the cart. What does `findLowestPrice([12, 5, 30])` return? Why? Which start value for `lowest` works?

```js
function findLowestPrice(prices) {
  let lowest = 0;
  for (let index = 0; index < prices.length; index += 1) {
    if (prices[index] < lowest) {
      lowest = prices[index];
    }
  }
  return lowest;
}
```
-Return value: `0`
-Why: `lowest` starts at `0`, and since every price in `[12, 5, 30]` is greater than `0`, `prices[index] < lowest` is always `false`, so `lowest` never updates.
-Which start value: `prices[0]` (the first item in the array).

## 3. The shop wants to show the cart with a free sticker, and keep the original cart for the receipt. What are the two lines of output? Is the original cart kept?

```js
function addFreeGift(items) {
  items.push("sticker");
  return items;
}

const cart = ["notebook", "pen"];
const cartWithGift = addFreeGift(cart);

console.log(cart);
console.log(cartWithGift === cart);
```

- Two lines of output:
  1. `['notebook', 'pen', 'sticker']`
  2. `true`
- Is the original cart kept? No. Arrays are passed by reference and `.push()` mutates the original array in place.

## 4. What does each `console.log` show? Write the cart after each line.

```js
const cart = ["pen", "bag", "ruler", "eraser"];

console.log(cart.pop());
console.log(cart.unshift("notebook"));
console.log(cart.splice(1, 2));
console.log(cart);
```
- console.log(cart.pop())
  - Output: "eraser"
  - cart after: ["pen", "bag", "ruler"]

- console.log(cart.unshift("notebook"))
  - Output: 4
  - cart after: ["notebook", "pen", "bag", "ruler"]

- console.log(cart.splice(1, 2))
  - Output: ["pen", "bag"] 
  - cart after: ["notebook", "ruler"]

- console.log(cart)
  - Output: ["notebook", "ruler"]
  - cart after: ["notebook", "ruler"]

## 5. The customer's budget is RM47, and a total of exactly RM47 fits the budget. The loop removes items from the end of the cart until the total fits. What is the output? Is it right? What do you change?

```js
const prices = [12, 5, 30, 8];
const budget = 47;

let total = 55;
while (total >= budget) {
  total = total - prices.pop();
}

console.log(prices);
console.log(total);
```
- Output:
  - [12, 5]
  - 17
- Is it right?
  - No. After removing 8, total becomes 47, which already fits the RM47 budget. Because the condition uses >=, the loop runs one extra time and removes 30 as well.
- What do you change?
  - Change while (total >= budget) to while (total > budget) so it stops once total equals 47.

## 6. This function calculates what a customer pays: an empty cart gets `null`, delivery costs RM5, and it is free from RM50. A classmate wrote the guard as `prices === []`. What does `calculateCartTotal([])` return? Why?

```js
function calculateCartTotal(prices) {
  if (prices === []) {
    return null;
  }

  let subtotal = 0;
  for (let index = 0; index < prices.length; index += 1) {
    subtotal = subtotal + prices[index];
  }

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```
- Return value:
  - 5
- Why:
  - Arrays in JavaScript are compared by reference rather than value
  - The guard is skipped, subtotal stays 0, and the function adds the RM5 delivery fee (0 + 5 = 5).
  - Fix: Check prices.length === 0 instead.

## 7. In the challenge, `collectBargains(prices, maxPrice)` returns a new array with every price that is `maxPrice` or less. A classmate's version uses `<` in place of `<=`. Which call in this table gives a wrong result with their version? What does it return?

| Call | Result |
| --- | --- |
| `collectBargains([12, 5, 30, 8], 10)` | `[ 5, 8 ]` |
| `collectBargains([12, 5, 30, 8], 12)` | `[ 12, 5, 8 ]` |
| `collectBargains([12, 5, 30, 8], 4)` | `[]` |
| `collectBargains([], 10)` | `[]` |

- Wrong call:
  - collectBargains([12, 5, 30, 8], 12)
- What it returns:
  - [ 5, 8 ]
- Why:
  - Because < excludes boundary values that are equal (12 < 12 is false), it drops 12 instead of including prices equal to maxPrice.