const list = document.querySelector("#cart-list");
const shelfList = document.querySelector("#shelf");
const bargainTitle = document.querySelector("#shelf-title");

function showCart(cart) {
    list.replaceChildren();

    if (cart.length === 0) {
        const message = document.createElement("li");
        message.textContent = "Your cart is empty";
        list.append(message);
        return;
    }

    cart.forEach(function (item) {
        const line = document.createElement("li");
        line.textContent = item.name + " RM" + item.price;
        if (item.price <= 10) {
            line.classList.add("bargain");
        }
        list.append(line);
    });
}

const cart = [
    { name: "notebook", price: 12 },
    { name: "pen", price: 5 },
    { name: "bag", price: 30 },
    { name: "pencil", price: 8 },
];

function showShelf(cart, maxPrice) {
    shelfList.replaceChildren();

    let bargainCounter = 0;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].price <= maxPrice) {
            bargainCounter++;
        }
    }

    bargainTitle.textContent = "Bargains (" + bargainCounter + ")";

    if (bargainCounter === 0) {
        const line = document.createElement("li");
        line.textContent = "No bargains today";
        shelfList.append(line);
        return;
    }

    cart.forEach(function (item) {
        const line = document.createElement("li");
        line.textContent = item.name + " RM" + item.price;

        if (item.price <= maxPrice) {
            shelfList.append(line);
        }
    })
}

showCart(cart);
// showShelf(cart, 10);
// showShelf(cart, 12);
// showShelf(cart, 4);
// showShelf([], 10);
showShelf(cart, 30);