const applicants = [
    { name: "sai", age: 19, percentage: 82, department: "CSE" },
    { name: "kurnal", age: 17, percentage: 91, department: "ECE" },
    { name: "Vikram", age: 20, percentage: 55, department: "MECH" },
    { name: "pavan", age: 18, percentage: 74, department: "CSE" }
];

console.log("--- Applicant Roster ---");
for (let app of applicants) {
    console.log(app.name);
}

let eligibleCount = 0;
console.log("\n--- Admission Eligibility Matrix ---");
for (let app of applicants) {
    if (app.age >= 18 && app.percentage >= 60) {
        console.log(`${app.name}: ELIGIBLE`);
        eligibleCount++;
    } else {
        console.log(`${app.name}: NOT ELIGIBLE`);
    }
}
console.log(`\nTotal Applicants Passing Verification Filters: ${eligibleCount}`);

console.log("\n--- Lab Allocations ---");
for (let app of applicants) {
    switch (app.department) {
        case "CSE":
            console.log(`${app.name} directed to Computer Lab Block A.`);
            break;
        case "ECE":
            console.log(`${app.name} directed to Microprocessor Lab Block B.`);
            break;
        case "MECH":
            console.log(`${app.name} directed to Workshop Shed C.`);
            break;
        default:
            console.log(`${app.name} directed to General Administration Block.`);
    }
}

function evaluateApplication(candidate, dispatchCallback) {
    let passed = (candidate.age >= 18 && candidate.percentage >= 60);
    dispatchCallback(candidate.name, passed, candidate.department);
}

function sendLetter(name, isApproved, dept) {
    if (isApproved) {
        console.log(`[LETTER SENT] Congratulations ${name}! You are provisionally admitted into the ${dept} Program.`);
    } else {
        console.log(`[LETTER SENT] Regrets notice dispatched to ${name}. Qualification standard unmet.`);
    }
}

console.log("\n--- Printing Dispatched Mailbox Logs ---");
evaluateApplication(applicants[0], sendLetter);
evaluateApplication(applicants[1], sendLetter);