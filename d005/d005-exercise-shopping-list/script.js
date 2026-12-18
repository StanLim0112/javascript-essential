const itemInput = document.querySelector("#item");
const addButton = document.querySelector("#add-item");
const clearButton = document.querySelector("#clear-list");
const message = document.querySelector("#message");
const shoppingList = document.querySelector("#shopping-list");

const items = [];

function renderItems() {
  shoppingList.replaceChildren();

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const line = document.createElement("li");
    line.textContent = item + " ";

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";

    removeButton.addEventListener("click", function () {
      items.splice(i, 1);
      renderItems();
      message.textContent = item + " removed.";
    });

    line.append(removeButton);
    shoppingList.append(line);
  }
}

function addItem() {
  const text = itemInput.value.trim();

  if (text === "") {
    message.textContent = "Enter an item.";
    return;
  }

  const target = text.toLowerCase();
  for (let i = 0; i < items.length; i++) {
    if (items[i].toLowerCase() === target) {
      message.textContent = text + " is already on the list.";
      return;
    }
  }

  items.push(text);
  renderItems();
  itemInput.value = "";
  message.textContent = text + " added.";
}

addButton.addEventListener("click", function () {
  addItem();
});

clearButton.addEventListener("click", function () {
  items.splice(0, items.length);
  renderItems();
  message.textContent = "List cleared.";
});

itemInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addItem();
  }
});

// Similar to lesson and challenge