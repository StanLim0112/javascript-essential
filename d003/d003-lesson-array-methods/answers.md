# Array methods: my answers

## 1. A classmate wants an array with the name of each item: `[ 'pen', 'bag' ]`. What does this code print? Why? Which method must they use?

```js
const cart = [
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
];

const names = cart.forEach(function (item) {
  return item.name;
});

console.log(names);
```

- What it prints: undefined.
- Why: forEach() runs the callback for each element and always returns undefined, ignoring the return item.name; inside the callback.
- Method to use: .map() , because it collects each callback's returned value into a new array without changing the original cart array.

```js
const cart = [
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
];

const names = cart.map(function (item) {
  return item.name;
});

console.log(names); // ["pen", "bag"]
```

## 2. A classmate wants the price of the first item that costs less than RM10. What does this code print? Why? Which method must they use?

```js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "pencil", price: 8 },
];

const cheap = cart.filter(function (item) {
  return item.price < 10;
});

console.log(cheap.price);
```

- What it prints: undefined.
- Why: filter() returns a new array of all matching items ([{ name: "pen", price: 5 }, { name: "pencil", price: 8 }]), not a single item object. Arrays do not have a .price property, so cheap.price evaluates to undefined.
- Method to use: find(), because it returns the first matching element (or undefined if none match) instead of building an array of all matches.

```js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "pencil", price: 8 },
];

const firstCheap = cart.find(function (item) {
  return item.price < 10;
});

console.log(firstCheap?.price); // 5
```

## 3. A classmate wants the labels of the items of RM10 or less: `[ 'pen RM5' ]`. They put `map` before `filter`. What does this code print? Why? What do they change?

```js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
];

const labels = cart
  .map(function (item) {
    return item.name + " RM" + item.price;
  })
  .filter(function (label) {
    return label.price <= 10;
  });

console.log(labels);
```

- What it prints: [] (an empty array).
- Why: .map() runs first and converts each item object into a string ("notebook RM12" and "pen RM5"). Strings do not have a .price property, so label.price is undefined, and undefined <= 10 evaluates to false for every element.
- What to change: Call .filter() first on the item objects (item.price <= 10), then call .map() to format the remaining items into strings.

```js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
];

const labels = cart
  .filter(function (item) {
    return item.price <= 10;
  })
  .map(function (item) {
    return item.name + " RM" + item.price;
  });

console.log(labels); // ["pen RM5"]
```

## 4. `getPrice` must return the price of the item with the name `name`. What do the two calls print? What must the function do when the item is not in the cart?

```js
function getPrice(cart, name) {
  const found = cart.find(function (item) {
    return item.name === name;
  });
  return found.price;
}

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
];

console.log(getPrice(cart, "pen"));
console.log(getPrice(cart, "ruler"));
```

- What the two calls do: The first call (getPrice(cart, "pen")) prints 5. The second call (getPrice(cart, "ruler")) throws a TypeError (Cannot read properties of undefined (reading 'price')) because "ruler" is not in cart, so .find() returns undefined and accessing found.price fails.
- What the function must do when not found: Check if found is undefined (or false) and return a safe value such as null or undefined instead of reading found.price.

```js
function getPrice(cart, name) {
  const found = cart.find(function (item) {
    return item.name === name;
  });

  if (!found) {
    return null;
  }

  return found.price;
}

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
];

console.log(getPrice(cart, "pen"));   // 5
console.log(getPrice(cart, "ruler")); // null
```

## 5. The receipt must show the names as `notebook, pen, bag`. A classmate writes this code. What does it print? What do they change?

```js
const names = ["notebook", "pen", "bag"];
console.log(names.toString());
```

- What it prints: "notebook,pen,bag" (with no spaces after the commas).
- What to change: Use names.join(", ") instead of names.toString() so elements are joined with a comma and a space (", ").

```js
const names = ["notebook", "pen", "bag"];
console.log(names.join(", ")); // "notebook, pen, bag"
```

## 6. `showBargains(cart, maxPrice)` returns one line with every item that costs `maxPrice` or less, for example `pen RM5, pencil RM8`, or `No bargains today` when there are none. A classmate's version keeps the items with `item.price < maxPrice`. Which call in this table gives a wrong result with their version? What does it return?

The cart is notebook RM12, pen RM5, bag RM30 and pencil RM8.

| Call | Result |
| --- | --- |
| `showBargains(cart, 10)` | `pen RM5, pencil RM8` |
| `showBargains(cart, 12)` | `notebook RM12, pen RM5, pencil RM8` |
| `showBargains(cart, 4)` | `No bargains today` |
| `showBargains([], 10)` | `No bargains today` |

- Which call gives a wrong result: showBargains(cart, 12). Because the classmate uses < instead of <=, an item whose price equals maxPrice (notebook at RM12) is excluded instead of included.
- What it returns: "pen RM5, pencil RM8" instead of "notebook RM12, pen RM5, pencil RM8".
- Why the other calls match: For showBargains(cart, 10), no item costs exactly RM10 (pen is RM5, pencil is RM8). For showBargains(cart, 4) and showBargains([], 10), there are no items under RM4 or in an empty cart, so both return "No bargains today".

## 7. In the challenge, `makeSaleCart(cart, discount)` returns a new cart in which each item costs `discount` less, and it must not change `cart`. A classmate writes this version. What are the three lines of output? Which rule does it break, and why?

```js
function makeSaleCart(cart, discount) {
  return cart.map(function (item) {
    item.price = item.price - discount;
    return item;
  });
}

const cart = [{ name: "pen", price: 5 }];
const saleCart = makeSaleCart(cart, 1);

console.log(cart[0].price);
console.log(saleCart === cart);
console.log(saleCart[0] === cart[0]);
```

- What the three lines of output are:
  1. 4
  2. false
  3. true
- Which rule it breaks and why: It breaks the non-mutation rule because it changes item.price directly on the original object inside cart. Even though .map() returns a new array (saleCart === cart is false), item still points to the same object in memory (saleCart[0] === cart[0] is true), so cart[0].price becomes 4.
- How to fix it: Create and return a new object with the discounted price instead of changing item.price.

```js
function makeSaleCart(cart, discount) {
  return cart.map(function (item) {
    let price = item.price - discount;
    if (price < 0) {
      price = 0;
    }

    return {
      name: item.name,
      price: price,
    };
  });
}