// Initialize inventory variables
let currentInventory = 3;
let targetInventory = 10;

// Display initial restocking message
console.log("Restocking Milk...");

// Restock one carton at a time until target inventory is reached
while (currentInventory < targetInventory) {
  currentInventory++;
  console.log(currentInventory);
}

// Display completion message once loop ends
console.log("Inventory restocking complete!");