function determineGrade(score) {
  // Return A, B, C, D, F, or null for invalid input.
  if (typeof score !== "number" || score < 0 || score > 100) {
    return null;
  }

  // Extra rules
  if (score >= 95 && score <= 100) {
    return "Score " + score + ": A+";
  } else if (score >= 90 && score < 95) {
    return "Score " + score + ": A";
  } else if (score >= 80 && score < 90) {
    return "Score " + score + ": B";
  } else if (score >= 70 && score < 80) {
    return "Score " + score + ": C";
  } else if (score >= 60 && score < 70) {
    return "Score " + score + ": D";
  } else if (score < 60) {
    return "Score " + score + ": F";
  }
}

const testScores = [90, 89, 80, 79, 70, 69, 60, 59, -1, 101, "eighty"];

for (const score of testScores) {
  console.log(determineGrade(score));
}

console.log(determineGrade(95));
console.log(determineGrade(94.5));
console.log(determineGrade(89.5));
console.log(determineGrade(59.5));
console.log(determineGrade(100.5));
console.log(determineGrade("85"));

