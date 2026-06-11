const products = [
    { productId: "PROD1", productName: "Wireless Mouse", price: 800, stock: 25 },
    { productId: "PROD2", productName: "Mechanical Keyboard", price: 3200, stock: 4 },
    { productId: "PROD3", productName: "HDMI Cable 2m", price: 350, stock: 50 },
    { productId: "PROD4", productName: "Gaming Monitor", price: 15000, stock: 8 }
];

console.log("--- Active Catalog ---");
for (let prod of products) {
    console.log(`${prod.productName} - ₹${prod.price}`);
}

let totalInventoryValue = 0;
for (let prod of products) {
    totalInventoryValue += (prod.price * prod.stock);
}
console.log(`\nTotal Warehouse Inventory Worth: ₹${totalInventoryValue}`);

console.log("\n--- Restock Alert! (Stock < 10) ---");
for (let prod of products) {
    if (prod.stock < 10) {
        console.log(`${prod.productName} Only ${prod.stock} left units!`);
    }
}

console.log("\n--- Inventory Status Report ---");
for (let prod of products) {
    let status = "";
    if (prod.stock === 0) {
        status = "OUT OF STOCK";
    } else if (prod.stock < 10) {
        status = "CRITICAL STOCK LOW";
    } else {
        status = "HEALTHY";
    }
    console.log(`${prod.productName}: Status -> ${status}`);
}

function processReport(items, formatCallback) {
    console.log("\n--- Running System Report Engine ---");
    for (let item of items) {
        formatCallback(item);
    }
}

function lineItemPrinter(product) {
    console.log(`[SKU: ${product.productId}] SKU Name: ${product.productName} | Total Liquid Liquidity: ₹${product.price * product.stock}`);
}

processReport(products, lineItemPrinter);