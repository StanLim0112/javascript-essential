function makeSaleCart(cart, discount) {
  if (cart.length === 0) {
    return [];
  }
  const discountCart = cart.map(function (item) {
    let discountPrice = item.price - discount;
    if (discountPrice < 0) {
      discountPrice = 0;
    }

    return item.name + " " + discountPrice;
  })

  // return ^^ format and .join is used to make the console cleaner to read, but there is an array of objects example down there as well
  return discountCart.join(", ");

  // Originally used this way, couldn't figure it out but left it here for future reference
  // return cart.map(function (item) {
  //   let salePrice = item.price - discount;
  //   if (salePrice < 0) {
  //     salePrice = 0;
  //   }

  //   return {
  //     name: item.name,
  //     price: salePrice,
  //   };
  // });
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

console.log(makeSaleCart(cart, 6));
console.log(cart);

