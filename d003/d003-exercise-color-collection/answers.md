# Color collection methods: my answers

## 1. For each task in Part 2, which method did you use, and what was the output?

| Task | Method | Output |
| --- | --- | --- |
| 1. pink | .find() | pink |
| 2. gray | .findIndex() | 4 |
| 3. black | .some() | true |
| 4. uppercase | .map() | [ 'AQUA', 'RED', 'BLUE', 'PINK', 'GRAY', 'CYAN', 'BLACK' ] |
| 5. one string | .join(", ") | aqua, red, blue |

## 2. What was the output of the seven calls in "Extra rules"?
pink
pink
not found
not found
[ 'yellow', 'purple', 'orange' ]
[]
[ 'black' ]


## 3. A classmate must remove every size with more than four characters from `sizes`. What does this code print? Which size is wrong, and why? Give two ways to fix it.

```js
const sizes = ["small", "large", "medium", "tiny"];

for (let index = 0; index < sizes.length; index += 1) {
  if (sizes[index].length > 4) {
    sizes.splice(index, 1);
  }
}

console.log(sizes);
```
- output printed : [ 'large', 'tiny' ]
- which size is wrong : "large" (length 5) is left in the array even though it has more than 4 characters.
- why it happens : Calling sizes.splice(index, 1) removes an element and shifts later elements left into lower indices while the loop still increments index += 1. When "small" (index 0) is removed, "large" shifts into index 0, and the next iteration moves to index = 1 ("medium"), skipping "large".
- fix 1 (loop backwards when splicing) : Iterate from sizes.length - 1 down to 0 (for (let index = sizes.length - 1; index >= 0; index -= 1)) so removing an item at index only shifts indices above index that have already been checked.
- fix 2 (use .filter() instead of mutating during iteration) : Keep items with size.length <= 4 using sizes.filter((size) => size.length <= 4) (reassigning or storing the filtered array).


## 4. A classmate wants to print "Black is in the palette" when the palette has the color black. What does this code print? Why? Which method must they use?

```js
const palette = ["black", "white"];

const hasBlack = palette.filter(function (color) {
  return color === "black";
});

if (hasBlack === true) {
  console.log("Black is in the palette");
} else {
  console.log("No black");
}
```

- output printed : No black
- why it happens : palette.filter(...) returns a new array (["black"]), not a boolean. Comparing an array to true with strict equality (["black"] === true) evaluates to false, so the else branch runs.
- method to use : .some() (returns true or false when at least one element matches the condition).
