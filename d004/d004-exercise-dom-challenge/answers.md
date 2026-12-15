# DOM manipulation challenge: my answers

## 1. After Part 1, what does the Console show for the elements that you logged? What does the Elements panel show inside `<div id="container">`?
- Console output:
  - `<h1 id="heading">DOM Manipulation Challenge</h1>`
  - `<p id="description">Use JavaScript to modify this webpage.</p>`
  - `<div id="box" class="is-blue">Box</div>`
  - `<button type="button">Click Me</button>`
  - `<div id="container">...</div>`
  - `<p id="removable-note">Remove this note with JavaScript.</p>`
- Elements panel inside `<div id="container">`:
  - `<div id="box" class="is-blue">Box</div>`
  - `<button type="button">Click Me</button>`


## 2. What was the output of the seven calls in "Extra rules"? What does the page show after them?
- Console output of the seven calls:
  1. `addButton("Save")` -> `2`
  2. `addButton("")` -> `2`
  3. `addButton("Cancel")` -> `3`
  4. `removeById("box")` -> `true`
  5. `removeById("box")` -> `false`
  6. `removeById("removable-note")` -> `false`
  7. `removeById("heading")` -> `true`
- Page state after the calls:
  - `#heading` is no longer on the page.
  - `#description` still shows `"Use JavaScript to modify this webpage."`.
  - `#box` is removed from `#container`, leaving three buttons: `Click Me`, `Save`, and `Cancel`.

## 3. A classmate wants to turn the box blue. The CSS has the rule `#box.is-blue { background: blue; }`. The box stays red, and the Console shows no error. Why? What do they change?

```js
const box = document.querySelector("#box");
box.classList.add(".is-blue");
```

- Why it stays red without a Console error: `classList.add()` takes a class name, not a CSS selector. Passing `".is-blue"` adds a class literally named `.is-blue` instead of `is-blue`, so the `#box.is-blue` CSS rule does not match, and no error is thrown because `".is-blue"` is a valid class token.
- What to change: Change `box.classList.add(".is-blue");` to `box.classList.add("is-blue");`.


## 4. A classmate wants to remove the note `<p id="removable-note">`. What happens when this code runs? Why? What do they change?

```js
const notes = document.querySelectorAll("#removable-note");
notes.remove();
```

- What happens when it runs: It throws a `TypeError` (`notes.remove is not a function`) in the Console, and `<p id="removable-note">` is not removed.
- Why: `document.querySelectorAll()` returns a `NodeList`, not a single element, and `NodeList` does not have a `.remove()` method.
- What to change: Change `document.querySelectorAll("#removable-note")` to `document.querySelector("#removable-note")` (and call `.remove()` on the single returned element).

## 5. A classmate writes this code to change the heading `<h1 id="heading">`. What does the Console show? Why? What do they change?

```js
const heading = document.querySelector("heading");
heading.textContent = "DOM Manipulation Challenge";
```

- What the Console shows: It throws a `TypeError` (`Cannot set properties of null (setting 'textContent')`), and the heading is not updated.
- Why: `"heading"` without a `#` matches a `<heading>` tag name instead of an element with `id="heading"`, so `document.querySelector("heading")` returns `null`.
- What to change: Change `document.querySelector("heading")` to `document.querySelector("#heading")`.
