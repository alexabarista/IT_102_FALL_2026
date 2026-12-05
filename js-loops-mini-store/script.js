// Store product names in an array so we can manage inventory items.
const inventory = ["Milk", "Bread", "Eggs", "Rice", "Apples"];

const inventoryList = document.getElementById("inventory-list");

// Start at index 0 because JavaScript arrays are zero-indexed. The loop adapts automatically to the list size.
for (let i = 0; i < inventory.length; i++) {
    // Create a list item and add the current product to the page.
    const listItem = document.createElement("li");
    listItem.textContent = inventory[i];
    inventoryList.appendChild(listItem);
}
