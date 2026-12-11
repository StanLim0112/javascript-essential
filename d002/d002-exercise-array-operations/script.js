const favoriteFoods = [
  "pizza",
  "sushi",
  "nasi lemak",
  "roti canai",
  "ice cream",
];

function printItems(items) {
  // Print each item with a loop.
  if (items.length === 0) {
    console.log("No items");
    return;
  }

  for (let i = 0; i < items.length; i++) {
    console.log((i + 1) + ". " + items[i]);
  }
}

// Sequence 1
printItems(favoriteFoods);

// Sequence 2
console.log(favoriteFoods.push("laksa"));
printItems(favoriteFoods);

// Sequence 3
console.log(favoriteFoods.pop());
printItems(favoriteFoods);

// Sequence 4
console.log(favoriteFoods.shift());
printItems(favoriteFoods);

// Sequence 5
console.log(favoriteFoods.unshift("cendol"));
printItems(favoriteFoods);

// Sequence 6
console.log(favoriteFoods.splice(1, 1));
printItems(favoriteFoods);

// Sequence 7
const selectedFoods = favoriteFoods.slice(0, 3);
console.log(selectedFoods);
printItems(favoriteFoods);

// Sequence 8
console.log(favoriteFoods);
console.log(selectedFoods);

const snacks = ["satay", "kuih"];
console.log(snacks.pop());
console.log(snacks.shift());
console.log(snacks.pop());
printItems(snacks);

const drinks = ["teh tarik", "kopi", "sirap", "milo"];
console.log(drinks.splice(1, 2));
printItems(drinks);
console.log(drinks.slice(0, 5));


// Apply push, pop, shift, unshift, splice, and slice in the required order.
// Print each returned value and the array state after every operation.

// Teacher, this exercise very confusing in terms of the phrasing of the requirements, I'm not sure to list the whole thing vertically down in the output or horizontally, because if it's horizontally it will render the function moot since I can just console.log(xxxxx);. Apart from that the requirements wasn't clear, at first I thought everything was meant to be done in the function but I think this is the correct way right?