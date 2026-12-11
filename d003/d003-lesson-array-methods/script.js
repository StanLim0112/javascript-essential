function makeSalesCart(cart, discount) {
  const labels = cart.map(function (item) {
      return item.name + " RM" + item.price;
    });

  if (labels.length === 0) {
    return "No bargains today";
  }

  return labels.join(", ");
}

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
];


console.log(makeSaleCart(cart, 1));	//notebook 11, pen 4, bag 29, pencil 7
console.log(makeSaleCart(cart, 6));	//notebook 6, pen 0, bag 24, pencil 2
console.log(makeSaleCart(cart, 0));	//notebook 12, pen 5, bag 30, pencil 8
console.log(makeSaleCart([], 6));	//[]
