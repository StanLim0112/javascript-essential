# Array and loop problems: my answers

## 1. What was the output of the required tests, before the extra rules?
| Test Call | Output |
| --- | --- |
| `sumArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])` | `55` |
| `sumEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])` | `30` |
| `concatenateStrings(["Hello", "World", "in", "JavaScript"])` | `"HelloWorldinJavaScript"` |
| `countSpecificLetterFrequency(["a", "b", "a", "c", "b", "a", "d"], "a")` | `3` |
| `sumArray([])` | `0` |
| `sumEvenNumbers([1, 3, 5])` | `0` |
| `concatenateStrings([])` | `""` |
| `countSpecificLetterFrequency(["b", "c"], "a")` | `0` |

## 2. What was the output of the nine calls in "Extra rules"?
| Test Call | Output |
| --- | --- |
| `sumArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])` | `55` |
| `sumEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])` | `30` |
| `concatenateStrings(["Hello", "World", "in", "JavaScript"])` | `"Hello World in JavaScript"` |
| `countSpecificLetterFrequency(["a", "b", "a", "c", "b", "a", "d"], "a")` | `3` |
| `sumArray([1, "2", 3])` | `4` |
| `sumArray(["a", "b"])` | `0` |
| `sumEvenNumbers([2, "4", 6])` | `8` |
| `sumEvenNumbers([-4, 3, "8"])` | `-4` |
| `concatenateStrings(["one"])` | `"one"` |
| `countSpecificLetterFrequency(["a", "b", "a"], 1)` | `null` |

## 3. A classmate's `sumArray` must return the sum of all the numbers in the array. What does `sumArray([1, 2, 3])` print with this version? In which iteration does it go wrong, and why? Which character do you change to fix it?

```js
function sumArray(numbers) {
  let total = 0;
  for (let index = 0; index <= numbers.length; index += 1) {
    total = total + numbers[index];
  }
  return total;
}

console.log(sumArray([1, 2, 3]));
```
- What it prints:
  - NaN
- In which iteration it goes wrong, and why:
  - It goes wrong on the 4th iteration (when index is 3).
  - [1, 2, 3] has a length of 3, so its valid indices are 0, 1, and 2. Because the loop uses <= instead of <, it runs one extra time when index === 3 (an off-by-one error).
  - numbers[3] is out of bounds and evaluates to undefined, and adding undefined to a number (6 + undefined) produces NaN.
- Which character to change to fix it:
  - Remove the = from <= in the loop condition so index <= numbers.length becomes index < numbers.length.

## 4. A classmate's function must return how many items of `letters` are exactly the same as `specificLetter`. What happens when you call it? Why? How do you fix it?

```js
function countSpecificLetterFrequency(letters, specificLetter) {
  for (let index = 0; index < letters.length; index += 1) {
    let count = 0;
    if (letters[index] === specificLetter) {
      count = count + 1;
    }
  }
  return count;
}

console.log(countSpecificLetterFrequency(["a", "b", "a"], "a"));
```

- What happens when you call it:
  - It crashes and throws a ReferenceError: count is not defined.
- Why:
  - Because let is block-scoped, declaring let count = 0 inside the for loop's curly braces { } means count only exists inside that loop block (and resets to 0 on every iteration).
  - Once the loop finishes, count is destroyed, so return count outside the loop tries to read a variable that does not exist in the outer function scope.
- How to fix it:
  - Move let count = 0; outside and before the for loop so it stays accessible to return count and accumulates matches across all iterations instead of resetting each time.