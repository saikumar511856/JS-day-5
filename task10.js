const inventory = [
    { brand: "Apple", model: "iPhone 15", price: 72000, stock: 14 },
    { brand: "Samsung", model: "Galaxy S24", price: 68000, stock: 8 },
    { brand: "OnePlus", model: "Nord CE 4", price: 19999, stock: 25 },
    { brand: "Xiaomi", model: "Redmi Note 13", price: 14500, stock: 30 }
];

console.log("--- Retail Display List ---");
for (let phone of inventory) {
    console.log(`${phone.brand} ${phone.model}`);
}

let totalStockValue = 0;
for (let phone of inventory) {
    totalStockValue += (phone.price * phone.stock);
}
console.log(`\nTotal Capital Locked in Mobile Stock: ₹${totalStockValue}`);

console.log("\n--- Premium Tier Smartphones (> ₹20,000) ---");
for (let phone of inventory) {
    if (phone.price > 20000) {
        console.log(`* ${phone.brand} ${phone.model} (Price: ₹${phone.price})`);
    }
}

console.log("\n--- Supplier Distribution Strategy ---");
for (let phone of inventory) {
    switch (phone.brand) {
        case "Apple":
            console.log(`${phone.model} routes via Exclusive Premium Brand Channel Outlets.`);
            break;
        case "Samsung":
            console.log(`${phone.model} routes via Omni-Channel Flagship Retail Operations.`);
            break;
        case "OnePlus":
        case "Xiaomi":
            console.log(`${phone.model} routes via Volume-Driven Open Market Distribution.`);
            break;
        default:
            console.log(`${phone.model} routes via Local Marketplace vendor channels.`);
    }
}

function runPeriodicReport(stockItems, formattingLogic) {
    console.log("\n=== CONSOLIDATED BRAND STOCK METRIC ===");
    for (let phone of stockItems) {
        formattingLogic(phone.brand, phone.model, phone.stock);
    }
}

function basicRowFormat(brand, model, stockCount) {
    console.log(`Brand: ${brand.padEnd(8)} | Model: ${model.padEnd(15)} | Warehoused units: ${stockCount}`);
}

runPeriodicReport(inventory, basicRowFormat);