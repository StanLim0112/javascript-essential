# Responding to user actions: my answers

## 1. A classmate wants a "Thank you" message when the customer clicks Checkout. The page has `<button id="checkout">` and `<p id="message">`. What does the page show after the reload, before any click? What happens on a click? Why? What do they change?

```js
const message = document.querySelector("#message");
const checkoutButton = document.querySelector("#checkout");

function showThanks() {
  message.textContent = "Thank you!";
}

checkoutButton.addEventListener("click", showThanks());
```

- After reload (before any click): `#message` already shows `Thank you!`.
- On a click: Nothing happens because `showThanks()` returned `undefined`, not a function.
- Why: Writing `showThanks()` with parentheses calls the function immediately while the script loads instead of passing the function itself as a callback for future clicks.
- What to change: Remove the parentheses so you pass the function reference: `checkoutButton.addEventListener("click", showThanks);`.

## 2. A classmate wants a search: the customer types a name in `<input id="item-name">` and clicks `<button id="add-item">`, and the message shows `Searching for ` and the name. The customer types `ruler` and clicks. What does the message show? Why? What do they change?

```js
const nameInput = document.querySelector("#item-name");
const addButton = document.querySelector("#add-item");
const message = document.querySelector("#message");
const searchText = nameInput.value.trim();

addButton.addEventListener("click", function () {
  message.textContent = "Searching for " + searchText;
});
```

- What the message shows: `Searching for `
- Why: `const searchText = nameInput.value.trim();` runs once when the page loads while the input box is empty (`""`), so `searchText` stays an empty string even after the user types `ruler` and clicks.
- What to change: Move `const searchText = nameInput.value.trim();` inside the click listener so it reads the input value at the moment of the click.

## 3. A classmate wants to show the price with RM2 of delivery. The customer types `5` in `<input id="item-price">`, and clicks outside the box. What does the message show? Why? What do they change?

```js
const priceInput = document.querySelector("#item-price");
const message = document.querySelector("#message");

priceInput.addEventListener("change", function () {
  const total = priceInput.value + 2;
  message.textContent = "With delivery: RM" + total;
});
```

- What the message shows: `With delivery: RM52`
- Why: `priceInput.value` is a string (`"5"`), and using `+` with a string joins text instead of adding numbers, turning `"5" + 2` into `"52"`.
- What to change: Convert the input value to a number before adding `2`, for example `const total = Number(priceInput.value.trim()) + 2;`.

## 4. "Add to cart" must refuse an item when the name is empty, or the price is empty, or the price is not a number. A classmate writes the check below. Which of the four inputs in the table get into the cart with their check, but must be refused? Why?

```js
const name = nameInput.value.trim();
const priceText = priceInput.value.trim();
const price = Number(priceText);

if (name === "" && priceText === "") {
  message.textContent = "Enter a name and a price.";
  return;
}
```

| Item | Price (RM) |
| --- | --- |
| `ruler` | `3` |
| (empty) | `3` |
| `eraser` | (empty) |
| (empty) | (empty) |

- Inputs that get into the cart but must be refused: `(empty)` name with price `3`, and `eraser` with `(empty)` price.
- Why: The condition uses `&&` ("and") for `name === "" && priceText === ""`, so it only refuses when both fields are empty at the same time; when only one field is empty, the condition is false, and it also fails to check `Number.isNaN(price)` or use `||` ("or").

## 5. A classmate shows each item of a wishlist with a "Remove" button. The wishlist is `["pen", "bag", "ruler"]`, and the page shows the three lines. The customer clicks "Remove" on the bag, and then "Remove" on the ruler. What does the page show after each click? What is in `wishlist` after the two clicks? Why?

```js
const list = document.querySelector("#cart-list");
const wishlist = ["pen", "bag", "ruler"];

wishlist.forEach(function (name, index) {
  const line = document.createElement("li");
  line.textContent = name + " ";
  const removeButton = document.createElement("button");
  removeButton.textContent = "Remove";
  removeButton.addEventListener("click", function () {
    wishlist.splice(index, 1);
  });
  line.append(removeButton);
  list.append(line);
});
```

- Page after click 1 (Remove on bag): Still shows all three lines (`pen`, `bag`, `ruler`).
- Page after click 2 (Remove on ruler): Still shows all three lines (`pen`, `bag`, `ruler`).
- What is in `wishlist` after the two clicks: `["pen", "ruler"]`.
- Why: The listener removes an item from `wishlist` with `splice`, but never calls a render function to update the DOM, so the page still shows the original three `<li>` elements; after `"bag"` (index `1`) is removed, `wishlist` becomes `["pen", "ruler"]`, so clicking "Remove" on the `"ruler"` line runs `wishlist.splice(2, 1)`, which removes nothing because index `2` is past the end of the array.

## 6. A classmate's "Add to cart" listener appends a new line to the list, and does not change the cart. The cart starts with notebook, pen, bag and pencil, and every "Remove" button calls `showCart(cart)` after `splice`, as in the lesson. The customer adds `ruler` with a price of `3`, and then clicks "Remove" on the bag. What does the cart page show after each of the two actions? Why?

```js
addButton.addEventListener("click", function () {
  const line = document.createElement("li");
  line.textContent = nameInput.value + " RM" + priceInput.value;
  list.append(line);
});
```

- After adding `ruler` (price `3`): The page shows `notebook`, `pen`, `bag`, `pencil`, and `ruler` (5 lines).
- After clicking "Remove" on `bag`: The page shows `notebook`, `pen`, and `pencil` (3 lines).
- Why: Adding `ruler` only appended a DOM `<li>` without pushing it to `cart`, so `cart` still held 4 items (`notebook`, `pen`, `bag`, `pencil`). Clicking "Remove" on `bag` spliced `bag` out of `cart` (leaving 3 items) and called `showCart(cart)`, which clears the list and redraws only from `cart`—removing `bag` and wiping out the unstored `ruler` line.

## 7. In the challenge, "Undo" puts the last removed item back into the cart, at the same place where it was. A classmate's "Undo" puts the item back with `cart.push(lastRemoved);`. Which of these tests gives a wrong result with their version? What does the cart show?

The cart starts with notebook, pen, bag and pencil. Each test starts from a reload.

| Actions | The cart shows |
| --- | --- |
| Remove the pen, Undo | notebook, pen, bag, pencil |
| Remove the pencil, Undo | notebook, pen, bag, pencil |
| Remove all four items, Undo | pencil |

- Wrong tests with `cart.push(lastRemoved)`: Only "Remove the pen, Undo".
- What the cart shows for each test:
  - Remove the pen, Undo: `notebook`, `bag`, `pencil`, `pen` (wrong order — `pen` goes to the end instead of between `notebook` and `bag`).
  - Remove the pencil, Undo: `notebook`, `pen`, `bag`, `pencil` (matches — `pencil` was already at the end, so `push` puts it back in the same place).
  - Remove all four items, Undo: `pencil` (matches — `cart` is empty, so `push` puts `pencil` as the only item).
- Why: `cart.push()` always appends to the end of the array instead of restoring the item at its saved `index` with `splice(index, 0, item)`.
