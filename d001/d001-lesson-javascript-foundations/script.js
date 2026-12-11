function calculateMemberTotal (unitPrice, quantity, isMember) {
    if (quantity <= 0) {
        return null;
    }

    let totalPrice = 0;
    let finalPrice = 0;

    if (quantity >= 10) {
        totalPrice = ((unitPrice - 1) * quantity);
    } else {
        totalPrice = unitPrice * quantity;
    }

    if (isMember) {
        finalPrice = totalPrice;
    } else if (!isMember && totalPrice < 50) {
        finalPrice = totalPrice + 5;
    } else if (!isMember && totalPrice >= 50) {
        finalPrice = totalPrice;
    }

    return finalPrice;
}

// This is AI's answer, just checking to see if it can be simplified
// function calculateMemberTotal(unitPrice, quantity, isMember) {
//     if (quantity <= 0) {
//         return null;
//     }

//     const effectiveUnitPrice = quantity >= 10 ? unitPrice - 1 : unitPrice;
//     const totalPrice = effectiveUnitPrice * quantity;

//     if (!isMember && totalPrice < 50) {
//         return totalPrice + 5;
//     }

//     return totalPrice;
// }

console.log(calculateMemberTotal(12, 3, false));
console.log(calculateMemberTotal(12, 3, true));
console.log(calculateMemberTotal(12, 0, true));
console.log(calculateMemberTotal(6, 9, false));
console.log(calculateMemberTotal(6, 10, false));
console.log(calculateMemberTotal(5, 10, false));
console.log(calculateMemberTotal(5, 10, true));



