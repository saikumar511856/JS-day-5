const movies = [
    { movieName: "Kalki 2898 AD", ticketPrice: 250, availableSeats: 45, language: "Telugu" },
    { movieName: "Vikram", ticketPrice: 200, availableSeats: 0, language: "Tamil" },
    { movieName: "Jawan", ticketPrice: 180, availableSeats: 12, language: "Hindi" }
];

console.log("--- Currently Showing ---");
for (let movie of movies) {
    console.log(movie.movieName);
}

let totalSeats = 0;
for (let movie of movies) {
    totalSeats += movie.availableSeats;
}
console.log(`\nTotal Free Seats across theaters: ${totalSeats}`);

// Check whether booking is possible
console.log("\n--- Availability Check ---");
for (let movie of movies) {
    if (movie.availableSeats > 0) {
        console.log(`${movie.movieName}: Available (${movie.availableSeats} seats left)`);
    } else {
        console.log(`${movie.movieName}: HOUSEFULL`);
    }
}

console.log("\n--- Language Routing ---");
for (let movie of movies) {
    switch (movie.language) {
        case "Telugu":
            console.log(`${movie.movieName} requires Tollywood Regional Distribution channels.`);
            break;
        case "Tamil":
            console.log(`${movie.movieName} requires Kollywood Regional Distribution channels.`);
            break;
        case "Hindi":
            console.log(`${movie.movieName} requires Bollywood National Distribution channels.`);
            break;
        default:
            console.log(`${movie.movieName}: Alternate Language Distribution.`);
    }
}

function bookTickets(movie, seatsRequested, onComplete) {
    if (movie.availableSeats >= seatsRequested) {
        movie.availableSeats -= seatsRequested;
        let bill = movie.ticketPrice * seatsRequested;
        onComplete(true, movie.movieName, seatsRequested, bill);
    } else {
        onComplete(false, movie.movieName, seatsRequested, 0);
    }
}

function handleBookingResponse(success, name, seats, total) {
    if (success) {
        console.log(`\n🎉 Success! Booked ${seats} tickets for '${name}'. Total Paid: ₹${total}.`);
    } else {
        console.log(`\n❌ Failed! Insufficient seats to complete booking of ${seats} tickets for '${name}'.`);
    }
}

bookTickets(movies[0], 3, handleBookingResponse); 
bookTickets(movies[1], 1, handleBookingResponse);