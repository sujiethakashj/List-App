const addBtn = document.getElementById("addBtn");
const itemInput = document.getElementById("itemInput");
const itemList = document.getElementById("itemList");

addBtn.addEventListener("click", addItem);

function addItem() {
    const text = itemInput.value.trim();

    if (text === "") {
        alert("Please enter an item");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
        ${text}
        <button onclick="removeItem(this)">X</button>
    `;

    itemList.appendChild(li);
    itemInput.value = "";
}

function removeItem(button) {
    button.parentElement.remove();
}
