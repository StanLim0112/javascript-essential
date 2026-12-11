// Challenge
function collectBargains(prices, maxPrice) {
    const newArray = [];

    for (let i = 0; i < prices.length; i++) {
        if (prices[i] <= maxPrice) {
            newArray.push(prices[i]);
        }
    }
    return newArray;
}

const prices = [12, 5, 30, 8];
console.log(collectBargains(prices, 10));
console.log(prices);


console.log(collectBargains([12, 5, 30, 8], 10));
console.log(collectBargains([12, 5, 30, 8], 12));
console.log(collectBargains([12, 5, 30, 8], 4));
console.log(collectBargains([], 10));

