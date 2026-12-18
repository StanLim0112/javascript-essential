const list = document.querySelector("#cart-list");
const message = document.querySelector("#message");
const nameInput = document.querySelector("#item-name");
const priceInput = document.querySelector("#item-price");
const addButton = document.querySelector("#add-item");
const checkoutButton = document.querySelector("#checkout");

// Challenge (To store last removed item)
const undoButton = document.querySelector("#undo");
let lastRemoved = null;

function showCart(cart) {
  list.replaceChildren();

  if (cart.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "Your cart is empty";
    list.append(empty);
    return;
  }

  cart.forEach(function (item, index) {
    const line = document.createElement("li");
    line.textContent = item.name + " RM" + item.price + " ";
    if (item.price <= 10) {
      line.classList.add("bargain");
    }

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.setAttribute("type", "button");
    removeButton.addEventListener("click", function () {
      // Challenge
      lastRemoved = {
        item: cart.splice(index, 1)[0],
        index: index,
      }
      showCart(cart);
      message.textContent = item.name + " removed.";
    });
    line.append(removeButton);

    list.append(line);
  });
}

function addItem() {
  const name = nameInput.value.trim();
  const priceText = priceInput.value.trim();
  const price = Number(priceText);

  if (name === "" || priceText === "" || Number.isNaN(price)) {
    message.textContent = "Enter a name and a price.";
    return;
  }

  const inCart = cart.some(function (item) {
    return item.name === name;
  });
  if (inCart) {
    message.textContent = name + " is already in your cart.";
    return;
  }

  cart.push({ name: name, price: price });
  showCart(cart);
  message.textContent = name + " added.";
  nameInput.value = "";
  priceInput.value = "";
}

// Undo function (listener)
function undoItem() {
  if (lastRemoved === null) {
    message.textContent = "Nothing to undo.";
    return;
  }

  cart.splice(lastRemoved.index, 0, lastRemoved.item);
  const restoredItem = lastRemoved.item;
  lastRemoved = null;
  showCart(cart);
  message.textContent = restoredItem.name + " is back.";
}

undoButton.addEventListener("click", undoItem);

function showCheckoutMessage() {
  message.textContent = "Checkout opens next week.";
}

addButton.addEventListener("click", addItem);

priceInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addItem();
  }
});

checkoutButton.addEventListener("click", showCheckoutMessage);

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
];

showCart(cart);
