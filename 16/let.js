let students = [
    { name: "Ismail", marks: 85 },
    { name: "Rahul", marks: 35 },
    { name: "Amit", marks: 65 },
    { name: "Sameer", marks: 25 },
    { name: "miraj", marks: 90 }
];
let results = students.map(student => {
    return {
        name: student.name,
        marks: student.marks,
        status: student.marks >= 35 ? "Pass" : "Fail"
    };
});



results.forEach(student => {
    console.log(
        `Name: ${student.name}, Marks: ${student.marks}, Result: ${student.status}`
    );
});

let passedStudents = results.filter(student => student.status === "Pass");



console.log("");

passedStudents.forEach(student => {
    console.log(`${student.name} - ${student.marks}`);
});

let totalMarks = students.reduce((total, student) => {
    return total + student.marks;
}, 0);

let average = totalMarks / students.length;

console.log("\nTotal Marks:", totalMarks);
console.log("Average Marks:", average);

console.log("");