const employees = [
    { id: 1, name: "sai", salary: 45000, department: "Engineering" },
    { id: 2, name: "pavan", salary: 28000, department: "HR" },
    { id: 3, name: "Amit", salary: 35000, department: "Marketing" },
    { id: 4, name: "venki", salary: 50000, department: "Engineering" }
];

console.log("--- Employee Roster ---");
for (let emp of employees) {
    console.log(emp.name);
}

let totalSalary = 0;
for (let emp of employees) {
    totalSalary += emp.salary;
}
console.log(`\nTotal Salary Expense: ₹${totalSalary}`);

console.log("\n--- High Earners (> ₹30,000) ---");
for (let emp of employees) {
    if (emp.salary > 30000) {
        console.log(`${emp.name} - ₹${emp.salary}`);
    }
}

console.log("\n--- Department Descriptions ---");
for (let emp of employees) {
    switch (emp.department) {
        case "Engineering":
            console.log(`${emp.name} works in Tech & Product Development.`);
            break;
        case "HR":
            console.log(`${emp.name} works in Talent Acquisition & Relations.`);
            break;
        case "Marketing":
            console.log(`${emp.name} works in Brand Management & Outreach.`);
            break;
        default:
            console.log(`${emp.name} works in a General Department.`);
    }
}

function generatePayrollReport(employeeList, callback) {
    console.log("\n--- Initiating Payroll Run ---");
    for (let emp of employeeList) {
        callback(emp);
    }
}

function payrollCallback(employee) {
    console.log(`Payroll processed successfully for ${employee.name}. Net Credited: ₹${employee.salary}`);
}

generatePayrollReport(employees, payrollCallback);