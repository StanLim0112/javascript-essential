# Changing the page with JavaScript: my answers

## 1. A classmate wants to add a line to the list `<ul id="cart-list">`. What happens when this code runs? Why? What do they change?

```js
const list = document.querySelector("cart-list");
const line = document.createElement("li");
line.textContent = "ruler RM3";
list.append(line);
```

- What happens: It throws a TypeError (Cannot read properties of null (reading 'append')) because document.querySelector("cart-list") looks for a <cart-list> tag instead of an element with id="cart-list", so list is null.
- Why: In CSS selectors used by querySelector(), an ID selector requires a leading # (#cart-list). Without #, "cart-list" is treated as an HTML element tag name.
- What to change: Pass "#cart-list" (with the # prefix) to document.querySelector("#cart-list").

```js
const list = document.querySelector("#cart-list");
const line = document.createElement("li");
line.textContent = "ruler RM3";
list.append(line);
```


## 2. A classmate wants to show "eraser RM2" as a new line in the list `<ul id="cart-list">`. The page shows no new line, and the Console shows no error. Why? What do they add?

```js
const list = document.querySelector("#cart-list");
const line = document.createElement("li");
line.textContent = "eraser RM2";
console.log(line.textContent);
```

- What happens and why: Creating an element with document.createElement("li") and setting line.textContent only builds the node in memory, so nothing appears on the page until it is inserted into the DOM, and no error occurs because all referenced variables and methods are valid.
- What to add: Append line to list using list.append(line) (or list.appendChild(line)) after setting line.textContent.

```js
const list = document.querySelector("#cart-list");
const line = document.createElement("li");
line.textContent = "eraser RM2";
list.append(line);
console.log(line.textContent);
```

## 3. The page has a list `<ul id="cart-list">` with three `<li>` elements. A classmate wants all three lines to get the class `bargain`, but only the first one gets it. Why? How do they give the class to all three?

```js
const line = document.querySelector("#cart-list li");
line.classList.add("bargain");
```

- What happens and why: document.querySelector("#cart-list li") returns only the first matching <li> inside #cart-list, so line.classList.add("bargain") only adds the class to that first element.
- How to give the class to all three: Use document.querySelectorAll("#cart-list li") to get all matching <li> elements, then loop through them (for example with .forEach()) and call item.classList.add("bargain") on each one.

```js
const lines = document.querySelectorAll("#cart-list li");
lines.forEach(function (item) {
  item.classList.add("bargain");
});
```

## 4. A customer types their name in a form, and the page shows it in a heading. A classmate's code is below. The customer types `<b>Ali</b>`. What does the heading show? Why?

```js
const title = document.querySelector("#title");
const customerName = "<b>Ali</b>";
title.textContent = "Welcome, " + customerName;
```

- What the heading shows: Welcome, <b>Ali</b> (literally showing the `<b>` and `</b>` characters on the page).
- Why: Setting .textContent treats the string strictly as plain text rather than parsing HTML tags, so `<b>Ali</b>` is rendered literally instead of making "Ali" bold or creating an HTML element.

## 5. This function shows the names of the items in the list `<ul id="cart-list">`. The page starts with an empty list. How many lines does the list show after the three calls? Why? What do they change, so that the list shows only the items of the last call?

```js
const list = document.querySelector("#cart-list");

function showNames(names) {
  names.forEach(function (name) {
    const line = document.createElement("li");
    line.textContent = name;
    list.append(line);
  });
}

showNames(["pen", "bag"]);
showNames(["pen"]);
showNames(["ruler", "pencil"]);
```

- What happens and why: The list shows 5 lines in total ("pen", "bag", "pen", "ruler", "pencil") because showNames() appends new <li> elements to list on every call without clearing existing items first (2 from the first call + 1 from the second call + 2 from the third call = 5).
- What to change: Clear list at the start of showNames() (for example using list.replaceChildren() or list.innerHTML = "") before appending the new <li> items so only the latest call's items appear.

```js
const list = document.querySelector("#cart-list");

function showNames(names) {
  list.replaceChildren();

  names.forEach(function (name) {
    const line = document.createElement("li");
    line.textContent = name;
    list.append(line);
  });
}

showNames(["pen", "bag"]);
showNames(["pen"]);
showNames(["ruler", "pencil"]); // Shows only: ruler, pencil (2 lines)
```


## 6. In the challenge, `showShelf(cart, maxPrice)` shows each item that costs `maxPrice` or less in the list `#shelf`, and changes the heading `#shelf-title` to `Bargains (2)`, with the number of items on the shelf. A classmate's version writes the heading with this line. Which calls in this table give a wrong heading with their version? What do they show?

```js
shelfTitle.textContent = "Bargains (" + cart.length + ")";
```

The cart is notebook RM12, pen RM5, bag RM30 and pencil RM8.

| Call | The shelf shows | The heading |
| --- | --- | --- |
| `showShelf(cart, 10)` | pen RM5, pencil RM8 | `Bargains (2)` |
| `showShelf(cart, 4)` | No bargains today | `Bargains (0)` |
| `showShelf([], 10)` | No bargains today | `Bargains (0)` |
| `showShelf(cart, 30)` | all four items | `Bargains (4)` |

- Which calls give a wrong heading: `showShelf(cart, 10)` and `showShelf(cart, 4)`. Using `cart.length` counts every item in `cart` (4) instead of only the items that cost `maxPrice` or less.
- What their version shows for those calls:
  - `showShelf(cart, 10)` shows `"Bargains (4)"` instead of `"Bargains (2)"` (even though only `pen RM5` and `pencil RM8` are on the shelf).
  - `showShelf(cart, 4)` shows `"Bargains (4)"` instead of `"Bargains (0)"` (even though the shelf shows `"No bargains today"`).
- Why the other two calls match:
  - `showShelf([], 10)` has `cart.length === 0` and 0 matching items, so both give `"Bargains (0)"`.
  - `showShelf(cart, 30)` has all 4 items costing RM30 or less and `cart.length === 4`, so both give `"Bargains (4)"`.
