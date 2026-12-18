# Shopping list: my answers

## 1. What did the list and the message show after each of the seven actions in Part 1?

| Action | List | Message |
| --- | --- | --- |
| Type `rice` (with spaces), and click Add | `rice` | `rice added.` |
| Type `tea`, and click Add | `rice`, `tea` | `tea added.` |
| Type only spaces, and click Add | `rice`, `tea` | `Enter an item.` |
| Type `tea`, and click Add | `rice`, `tea` | `tea is already on the list.` |
| Click Clear | | `List cleared.` |
| Click Clear again | | `List cleared.` |
| Type `milk`, and click Add | `milk` | `milk added.` |

## 2. What did the list and the message show after each of the eight actions in "Extra rules"?

## 2. What did the list and the message show after each of the eight actions in "Extra rules"?

| Action | List | Message |
| --- | --- | --- |
| Type `rice`, and press Enter | `rice` | `rice added.` |
| Type `Rice`, and click Add | `rice` | `Rice is already on the list.` |
| Type `tea`, and press Enter | `rice`, `tea` | `tea added.` |
| Type `eggs`, and press Enter | `rice`, `tea`, `eggs` | `eggs added.` |
| Click "Remove" on `tea` | `rice`, `eggs` | `tea removed.` |
| Click "Remove" on `eggs` | `rice` | `eggs removed.` |
| Type `TEA`, and press Enter | `rice`, `TEA` | `TEA added.` |
| Click Clear, then type `rice`, and press Enter | `rice` | `rice added.` |

## 3. A classmate's Clear button is below. The list has `rice` and `tea`. The user clicks Clear, then types `milk` and clicks Add. What does the list show after each action? Why? What do they change?

```js
clearButton.addEventListener("click", function () {
  shoppingList.replaceChildren();
  message.textContent = "List cleared.";
});
```

After clicking Clear, the list is empty, and after adding `milk`, it shows `rice`, `tea`, and `milk`. Their Clear listener only empties the DOM (`shoppingList.replaceChildren()`) without emptying the `items` array, so the next `renderItems()` redraws the old items along with `milk`. They should empty the array with `items.splice(0, items.length);` and call `renderItems();` inside the Clear listener.

## 4. A classmate's `renderItems()` is below. The user adds `rice`, then `tea`, then `milk`. How many lines does the list show after the third Add? Why? What do they change?

```js
function renderItems() {
  items.forEach(function (item) {
    const line = document.createElement("li");
    line.textContent = item;
    shoppingList.append(line);
  });
}
```

The list shows 6 lines after the third Add (`rice`, then `rice` and `tea`, then `rice`, `tea`, and `milk`). Their `renderItems()` never clears existing `<li>` elements before appending, so every render stacks the old items on top of the new ones. They should add `shoppingList.replaceChildren();` at the start of `renderItems()`.

