const library = [
    { bookId: 1001, bookName: "Eloquent JavaScript", author: "Marijn Haverbeke", price: 1200, category: "Tech" },
    { bookId: 1002, bookName: "The Alchemist", author: "Paulo Coelho", price: 350, category: "Fiction" },
    { bookId: 1003, bookName: "Introduction to Algorithms", author: "CLRS", price: 2500, category: "Tech" },
    { bookId: 1004, bookName: "Wings of Fire", author: "APJ Abdul Kalam", price: 400, category: "Biography" }
];

console.log("--- Library Catalogue ---");
for (let book of library) {
    console.log(book.bookName);
}

let totalLibraryValue = 0;
for (let book of library) {
    totalLibraryValue += book.price;
}
console.log(`\nTotal Assets Inventory Value: ₹${totalLibraryValue}`);

console.log("\n--- Premium Reference Books (> ₹500) ---");
for (let book of library) {
    if (book.price > 500) {
        console.log(`- ${book.bookName} (₹${book.price})`);
    }
}

console.log("\n--- Classification Mapping ---");
for (let book of library) {
    switch (book.category) {
        case "Tech":
            console.log(`'${book.bookName}' belongs to the Computer Science & Engineering aisle.`);
            break;
        case "Fiction":
            console.log(`'${book.bookName}' belongs to the Creative Literature section.`);
            break;
        case "Biography":
            console.log(`'${book.bookName}' belongs to historical figures/memoirs section.`);
            break;
        default:
            console.log(`'${book.bookName}' placed in the General Reference stack.`);
    }
}

function issueBook(bookId, borrower) {
    let bookFound = null;
    for (let book of library) {
        if (book.bookId === bookId) {
            bookFound = book;
            break;
        }
    }
    
    console.log("\n--- Transaction Desk ---");
    if (bookFound) {
        console.log(`SUCCESS: '${bookFound.bookName}' issued to ${borrower}. Due date: in 14 days.`);
    } else {
        console.log(`FAILURE: Book with ID ${bookId} not present in our systems.`);
    }
}

issueBook(1001, "Naveenkumar");