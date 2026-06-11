const patients = [
    { patientId: "P001", patientName: "Verma", age: 67, disease: "Cataract" },
    { patientId: "P002", patientName: "Anjali", age: 34, disease: "Malaria" },
    { patientId: "P003", patientName: "Rao", age: 72, disease: "Hypertension" },
    { patientId: "P004", patientName: "Karthik", age: 19, disease: "Fracture" }
];

console.log("--- Patient Records ---");
for (let p of patients) {
    console.log(p.patientName);
}

console.log(`\nTotal Registered Inpatients: ${patients.length}`);

console.log("\n--- Geriatric Care Candidates (Age > 60) ---");
for (let p of patients) {
    if (p.age > 60) {
        console.log(`${p.patientName} (Age: ${p.age})`);
    }
}

console.log("\n--- Department Assignment ---");
for (let p of patients) {
    switch (p.disease) {
        case "Cataract":
            console.log(`${p.patientName} assigned to: Ophthalmology Dept.`);
            break;
        case "Malaria":
            console.log(`${p.patientName} assigned to: General Medicine Dept.`);
            break;
        case "Hypertension":
            console.log(`${p.patientName} assigned to: Cardiology Dept.`);
            break;
        case "Fracture":
            console.log(`${p.patientName} assigned to: Orthopedics Dept.`);
            break;
        default:
            console.log(`${p.patientName} assigned to: Outpatient Triage.`);
    }
}

function scheduleAppointment(patient, date, time, callback) {
    callback(patient.patientName, date, time);
}

function logAppointment(name, date, time) {
    console.log(`\n[APPOINTMENT FIXED] Patient: ${name} | Date: ${date} | Time Slot: ${time}`);
}

scheduleAppointment(patients[1], "12-June-2026", "10:30 AM", logAppointment);