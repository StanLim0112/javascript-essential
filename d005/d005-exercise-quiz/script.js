const submitButton = document.querySelector("#submit-answer");
const result = document.querySelector("#result");

// Extra rule: track tries across clicks and stop after a correct answer
let tries = 0;
let quizOver = false;

function checkAnswer(selectedValue) {
  // Extra rule: new question answer is Jupiter ("D") instead of Mercury ("C")
  // Return Correct! or Incorrect.
  if (selectedValue === "D") {
    return "Correct!";
  }
  return "Incorrect.";
}

// Attach the click listener, find the checked answer, and update the result.
submitButton.addEventListener("click", function () {
  // Extra rule: do not count tries or re-check after a correct answer
  if (quizOver) {
    result.textContent = "The quiz is over.";
    return;
  }

  const chosen = document.querySelector('input[name="answer"]:checked');
  // Note to self: Make sure to revisit this check in order to memorize it (Already understand)
  if (chosen === null) {
    result.textContent = "Select an answer.";
    return;
  }

  // Extra rule: increment tries only when an answer is chosen
  tries = tries + 1;
  const feedback = checkAnswer(chosen.value);

  // Extra rule: append try count and end the quiz on a correct answer
  result.textContent = feedback + " Tries: " + tries;
  if (feedback === "Correct!") {
    quizOver = true;
  }
});
