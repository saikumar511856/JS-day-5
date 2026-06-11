const passengers = [
    { passengerId: "B1", name: "Ganesh", seatNumber: 4, ticketPrice: 650, busType: "Sleeper AC" },
    { passengerId: "B2", name: "Radha", seatNumber: 12, ticketPrice: 450, busType: "Seater Non-AC" },
    { passengerId: "B3", name: "John", seatNumber: 18, ticketPrice: 650, busType: "Sleeper AC" }
];

console.log("--- Passenger Manifest ---");
for (let p of passengers) {
    console.log(p.name);
}

let totalCollection = 0;
for (let p of passengers) {
    totalCollection += p.ticketPrice;
}
console.log(`\nTotal Manifest Collection Intake: ₹${totalCollection}`);

console.log("\n--- Seat Occupancy Maps ---");
for (let p of passengers) {
    console.log(`Seat No: ${p.seatNumber} is securely locked by ${p.name}`);
}

console.log("\n--- Bus Operational Amenities ---");
for (let p of passengers) {
    switch (p.busType) {
        case "Sleeper AC":
            console.log(`${p.name} is on high-tier luxury route. Amenities: Blanket + Water provided.`);
            break;
        case "Seater Non-AC":
            console.log(`${p.name} is on standard economical transit route. Amenities: Natural ventilation.`);
            break;
        default:
            console.log(`${p.name} on general route configuration.`);
    }
}

function issueTicket(passengerData, printerCallback) {
    let ticketId = "TXN-" + passengerData.passengerId + "-" + Math.floor(1000 + Math.random() * 9000);
    printerCallback(passengerData, ticketId);
}

function renderTicket(p, txId) {
    console.log(`\n======================================
 BOARDING PASS | ID: ${txId}
 Passenger : ${p.name}
 Seat Assigned: ${p.seatNumber} | Class: ${p.busType}
 Fare Paid: ₹${p.ticketPrice}
======================================`);
}

issueTicket(passengers[0], renderTicket);