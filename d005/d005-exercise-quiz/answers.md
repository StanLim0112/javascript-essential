# Quiz application: my answers

## 1. What did the result paragraph show for each test of Part 1?

| Test | Result |
| --- | --- |
| no answer chosen | `Select an answer.` |
| Earth | `Incorrect.` |
| Venus | `Incorrect.` |
| Mercury | `Correct!` |
| Mars | `Incorrect.` |
| Earth, then Mercury | first: `Incorrect.`, then: `Correct!` |

## 2. What did the result paragraph show after each of the six actions in "Extra rules"?

| Action | Result |
| --- | --- |
| Click Submit with no answer chosen | `Select an answer.` |
| Choose Mars, and click Submit | `Incorrect. Tries: 1` |
| Choose Earth, and click Submit | `Incorrect. Tries: 2` |
| Click Submit again, with Earth still chosen | `Incorrect. Tries: 3` |
| Choose Jupiter, and click Submit | `Correct! Tries: 4` |
| Choose Venus, and click Submit | `The quiz is over.` |

## 3. A classmate's Submit listener is below. It works when an answer is chosen. What happens when the user clicks Submit with no answer chosen? Why? What do they change?

```js
submitButton.addEventListener("click", function () {
  const chosen = document.querySelector('input[name="answer"]:checked');
  result.textContent = checkAnswer(chosen.value);
});
```

- What happens: Clicking Submit with no answer chosen throws a `TypeError` in the console and does not update the result paragraph.
- Why: When no radio button is checked, `querySelector` returns `null`, so reading `chosen.value` fails.
- What to change: Check `if (chosen === null)` first, set `result.textContent = "Select an answer.";`, and `return` before calling `checkAnswer`.

## 4. A classmate counts the tries with the code below. The user chooses Earth and clicks Submit, then chooses Venus and clicks Submit. What does the result paragraph show after each click? Why? What do they change?

```js
submitButton.addEventListener("click", function () {
  let tries = 0;
  const chosen = document.querySelector('input[name="answer"]:checked');
  if (chosen === null) {
    result.textContent = "Select an answer.";
    return;
  }
  tries = tries + 1;
  result.textContent = checkAnswer(chosen.value) + " Tries: " + tries;
});
```

- What happens: After the first click (Earth), it shows `Incorrect. Tries: 1`, and after the second click (Venus), it shows `Incorrect. Tries: 1`.
- Why: `let tries = 0;` is declared inside the click listener, so it resets to `0` on every click instead of keeping the count between clicks.
- What to change: Move `let tries = 0;` outside the click listener so it persists across clicks.
