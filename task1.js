const students = [
    { id: 101, name: "loki", department: "CSE", mark: 85 },
    { id: 102, name: "pavan", department: "ECE", mark: 42 },
    { id: 103, name: "sai", department: "MECH", mark: 93 },
    { id: 104, name: "venki", department: "CSE", mark: 78 },
    { id: 105, name: "eswar", department: "EEE", mark: 65 }
];

console.log("--- Student Names ---");
for (let student of students) {
    console.log(student.name);
}

let totalMarks = 0;
for (let student of students) {
    totalMarks += student.mark;
}
console.log(`\nTotal Marks: ${totalMarks}`);

console.log("\n--- Students Scoring Above 80 ---");
for (let student of students) {
    if (student.mark > 80) {
        console.log(`${student.name} (${student.mark})`);
    }
}

console.log("\n--- Student Grades ---");
for (let student of students) {
    let grade = "";
    if (student.mark >= 90) {
        grade = "A";
    } else if (student.mark >= 75) {
        grade = "B";
    } else if (student.mark >= 50) {
        grade = "C";
    } else {
        grade = "Fail";
    }
    console.log(`${student.name}: Grade ${grade}`);
}

function printStudentDetails(studentArray) {
    console.log("\n--- Detailed Student Roster ---");
    for (let student of studentArray) {
        console.log(`ID: ${student.id} | Name: ${student.name} | Dept: ${student.department} | Mark: ${student.mark}`);
    }
}
printStudentDetails(students);