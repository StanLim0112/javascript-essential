# Array operations: my answers

## 1. In the required sequence, before the extra rules: does each method change `favoriteFoods`? What does it return? What does the array have after it?

| Method | Changes favoriteFoods? | Returns | Array after |
| --- | --- | --- | --- |
| push | Yes | `6` (the new length) | `[ 'pizza', 'sushi', 'nasi lemak', 'roti canai', 'ice cream', 'laksa' ]` |
| pop | Yes | `'laksa'` (the removed item) | `[ 'pizza', 'sushi', 'nasi lemak', 'roti canai', 'ice cream' ]` |
| shift | Yes | `'pizza'` (the removed item) | `[ 'sushi', 'nasi lemak', 'roti canai', 'ice cream' ]` |
| unshift | Yes | `5` (the new length) | `[ 'cendol', 'sushi', 'nasi lemak', 'roti canai', 'ice cream' ]` |
| splice | Yes | `[ 'sushi' ]` (array of removed items) | `[ 'cendol', 'nasi lemak', 'roti canai', 'ice cream' ]` |
| slice | No | `[ 'cendol', 'nasi lemak', 'roti canai' ]` (new copied array) | `[ 'cendol', 'nasi lemak', 'roti canai', 'ice cream' ]` |

## 2. What was the output of the lines in "Extra rules"?
| Line / Call | Output | Why |
| --- | --- | --- |
| `console.log(snacks.pop());` | `'kuih'` | Removes and returns the last item (`'kuih'`), leaving `['satay']`. |
| `console.log(snacks.shift());` | `'satay'` | Removes and returns the first item (`'satay'`), leaving `[]`. |
| `console.log(snacks.pop());` | `undefined` | `snacks` is already empty, so `pop()` returns `undefined`. |
| `printItems(snacks);` | `No items` | `snacks.length === 0`, triggering the empty-array check in `printItems()`. |
| `console.log(drinks.splice(1, 2));` | `[ 'kopi', 'sirap' ]` | Removes 2 items starting at index 1 and returns them in an array, leaving `['teh tarik', 'milo']`. |
| `printItems(drinks);` | `1. teh tarik`<br>`2. milo` | Prints the remaining 2 items in `drinks` with 1-based numbering. |
| `console.log(drinks.slice(0, 5));` | `[ 'teh tarik', 'milo' ]` | Copies from index 0 up to the end of the array without mutating `drinks` (an `end` index larger than `drinks.length` safely stops at the end). |

## 3. A classmate wants the first two foods in a new array, and wants to keep `foods` as it is. What are the two lines of output? What went wrong, and which method must they use?

```js
const foods = ["pizza", "sushi", "laksa", "cendol"];
const firstTwo = foods.splice(0, 2);
console.log(firstTwo);
console.log(foods);
```
- What are the two lines of output:
  - `[ 'pizza', 'sushi' ]`
  - `[ 'laksa', 'cendol' ]`
- What went wrong:
  - `splice(0, 2)` is a mutating method that modifies the original `foods` array in place by deleting the first two items (`'pizza'` and `'sushi'`), instead of keeping `foods` unchanged.
- Which method must they use:
  - Use `slice(0, 2)` instead (`const firstTwo = foods.slice(0, 2);`), which returns a shallow copy of the first two items in a new array without altering `foods`.

## 4. What happens on each line of this code? Why does the `push()` work, but line 4 does not?

```js
const foods = ["pizza", "sushi"];
foods.push("laksa");
console.log(foods);
foods = ["cendol"];
console.log(foods);
```

- Line-by-line output:
  - Line 1: Declares `foods` as a constant array `['pizza', 'sushi']`.
  - Line 2: Adds `'laksa'` to the existing array.
  - Line 3: Prints `[ 'pizza', 'sushi', 'laksa' ]`.
  - Line 4: Crashes with `TypeError: Assignment to constant variable.`
  - Line 5: Never runs.
- Why `push()` works, but line 4 fails:
  - `const` blocks reassignment (`foods = ...`), not mutation*(`foods.push(...)`).
  - `push()` changes the contents inside the same array, while `foods = ["cendol"]` tries to point `foods` to a brand-new array.

