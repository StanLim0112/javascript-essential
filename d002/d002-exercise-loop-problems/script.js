function sumArray(numbers) {
  // Return the sum of every number.
  let sum = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (typeof numbers[i] === "number") {
      sum += numbers[i];
    }
  }

  return sum;
}

function sumEvenNumbers(numbers) {
  // Return the sum of only the even numbers.
  let sum = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (typeof numbers[i] === "number") {
      if (numbers[i] % 2 === 0) {
        sum += numbers[i];
      }
    }
  }

  return sum;
}

function concatenateStrings(strings) {
  // Return one string containing every item in order.
  let concat = "";

  for (let i = 0; i < strings.length; i++) {
    if (typeof strings[i] === "string") {
      if (concat !== "") {
        concat += " ";
      }
      concat += strings[i];
    }
  }

  return concat;
}

function countSpecificLetterFrequency(letters, specificLetter) {
  // Return the number of exact matches.
  if (typeof specificLetter !== "string") {
    return null;
  }
  
  let count = 0;

  for (let i = 0; i < letters.length; i++) {
    if (letters[i] === specificLetter) {
      count++;
    }
  }

  return count;
}


console.log(sumArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); // 55
console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); // 30
console.log(concatenateStrings(["Hello", "World", "in", "JavaScript"])); // HelloWorldinJavaScript
console.log(
  countSpecificLetterFrequency(["a", "b", "a", "c", "b", "a", "d"], "a"),
); // 3

console.log(sumArray([]));
console.log(sumEvenNumbers([1, 3, 5]));
console.log(concatenateStrings([]));
console.log(countSpecificLetterFrequency(["b", "c"], "a"));

console.log(sumArray([1, "2", 3]));
console.log(sumArray(["a", "b"]));
console.log(sumEvenNumbers([2, "4", 6]));
console.log(sumEvenNumbers([-4, 3, "8"]));
console.log(concatenateStrings(["Hello", "World", "in", "JavaScript"]));
console.log(concatenateStrings(["one"]));
console.log(concatenateStrings([]));
console.log(countSpecificLetterFrequency(["a", "b", "a"], 1));
console.log(countSpecificLetterFrequency([], "a"));
