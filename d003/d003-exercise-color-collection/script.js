const colors = [
  "red",
  "green",
  "blue",
  "yellow",
  "pink",
  "purple",
  "gray",
  "orange",
  "cyan",
  "white",
];

function colorLengthGreaterThanFour(color) {
  // Return true when the color has more than four characters.
  if (color.length > 4) {
    return true;
  } else {
    return false;
  }
}

// Extra rules
function findColor(list, name) {
  const match = list.find(function (item) {
    return item.toLowerCase() === name.toLowerCase();
  });

  if (match !== undefined) {
    return match;
  } else {
    return "not found";
  }
}

function colorsLongerThan(list, length) {
  const longColors = list.filter(function (color) {
    return color.length > length;
  })
  return longColors;
}

// Follow Part 1 in README.md, then choose methods for Part 2
// from the result each requirement needs.

// Part 1
// 1.
colors.forEach(function (color) {
  console.log(color);
})

// 2.
colors.forEach(function (color) {
  console.log(color, colorLengthGreaterThanFour(color));
})

// 3.
const splicedColors = colors.slice();
for (let i = splicedColors.length - 1; i >= 0; i--) {
  if (colorLengthGreaterThanFour(splicedColors[i])) {
    splicedColors.splice(i, 1);
  }
}

console.log(splicedColors);

// 4.
const shortColors = colors.filter(function (color) {
  return !colorLengthGreaterThanFour(color);
})

console.log(shortColors);

// 5.
console.log(splicedColors);
console.log(shortColors);
console.log(colors);

// 6.
shortColors.push("black");
console.log(shortColors);

// 7.
shortColors.unshift("aqua");
console.log(shortColors);

// 8.
const selectedColors = shortColors.slice(0, 3);
console.log(selectedColors);

// 9.
selectedColors.forEach(function (color) {
  console.log(color);
})

// Part 2
// 1.
const firstColor = shortColors.find(function (color) {
  return color === "pink";
})
console.log(firstColor);

// 2.
const indexColor = shortColors.findIndex(function (color) {
  return color === "gray";
})
console.log(indexColor);

// 3.
const trueOrFalse = shortColors.some(function (color) {
  return color === "black";
})
console.log(trueOrFalse);

// 4.
const newColorUpper = shortColors.map(function (color) {
  return color.toUpperCase();
})
console.log(newColorUpper);

// 5.
console.log(selectedColors.join(", "));

// Extra rules
console.log(findColor(shortColors, "pink"));
console.log(findColor(shortColors, "Pink"));
console.log(findColor(shortColors, "brown"));
console.log(findColor([], "red"));
console.log(colorsLongerThan(colors, 5));
console.log(colorsLongerThan(colors, 6));
console.log(colorsLongerThan(shortColors, 4));
