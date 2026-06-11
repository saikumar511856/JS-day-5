const menu = [
    { id: 1, foodName: "Paneer Butter Masala", price: 240, category: "North Indian" },
    { id: 2, foodName: "Masala Dosa", price: 90, category: "South Indian" },
    { id: 3, foodName: "Chicken Biryani", price: 280, category: "North Indian" },
    { id: 4, foodName: "Idli Sambar", price: 60, category: "South Indian" }
];

console.log("--- Menu Items ---");
for (let item of menu) {
    console.log(item.foodName);
}

let totalMenuValue = 0;
for (let item of menu) {
    totalMenuValue += item.price;
}
console.log(`\nTotal Menu Asset Value: ₹${totalMenuValue}`);

console.log("\n--- Premium Items (> ₹200) ---");
for (let item of menu) {
    if (item.price > 200) {
        console.log(`${item.foodName} - ₹${item.price}`);
    }
}

console.log("\n--- Category Metadata ---");
for (let item of menu) {
    switch (item.category) {
        case "North Indian":
            console.log(`${item.foodName}: Rich, spiced curries served with flatbreads or rice.`);
            break;
        case "South Indian":
            console.log(`${item.foodName}: Fermented rice-and-lentil batters, served crispy or steamed.`);
            break;
        default:
            console.log(`${item.foodName}: Miscellaneous Cuisine.`);
    }
}

function processOrder(itemOrdered, quantity, confirmationCallback) {
    let totalCost = itemOrdered.price * quantity;
    confirmationCallback(itemOrdered.foodName, totalCost);
}

function displayConfirmation(name, total) {
    console.log(`\n[ORDER CONFIRMED] 1x ${name}. Total Bill: ₹${total}. Preparing fresh now!`);
}

processOrder(menu[2], 1, displayConfirmation); // Ordering Chicken Biryani