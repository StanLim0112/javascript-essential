// Inspect index.html, then write the selections and DOM changes from README.md.
// Use the browser checkpoints to verify your work as you go.
// Part 1
// 1.
const head = document.querySelector("#heading");
console.log(head);
head.textContent = "DOM Manipulation Challenge";

// 2.
const desc = document.querySelector("#description");
console.log(desc);
desc.textContent = "Use JavaScript to modify this webpage.";

// 3.
const boxStyle = document.querySelector("#box");
console.log(boxStyle);
boxStyle.classList.add("is-blue");

// 4.
const button = document.createElement("button");
console.log(button);

// 5.
button.textContent = "Click Me";
button.setAttribute("type", "button");

// 6.
const container = document.querySelector("#container");
console.log(container);
container.append(button);

// 7.
const removableNote = document.querySelector("#removable-note");
console.log(removableNote);
removableNote.remove();

// Extra rules
function addButton(label) {
    // Declared container here again just for testing purpose and future reference. I know it's already declared outside from previous step
    const container = document.querySelector("#container");

    // For future-self, in case of white space or null, can use typeof or trim() here
    if (label !== "") {
        const btn = document.createElement("button");
        btn.textContent = label;
        btn.setAttribute("type", "button");
        container.append(btn);
    }

    return document.querySelectorAll("#container button").length;
}

function removeById(id) {
    const element = document.querySelector("#" + id);

    if (!element) {
        return false;
    } else {
        element.remove();
        return true;
    }
}

// // Extra rules test
console.log(addButton("Save"));
console.log(addButton(""));
console.log(addButton("Cancel"));
console.log(removeById("box"));
console.log(removeById("box"));
console.log(removeById("removable-note"));
console.log(removeById("heading"));