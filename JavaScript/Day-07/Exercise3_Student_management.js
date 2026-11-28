/**
 * Requirements:
    Display all student names.
    Find students who scored more than 60.
    Find the student named Amit.
    Create a new array containing only student names.
    Calculate the total marks.
    Calculate the average marks.
 */

let students = [
  { name: "Jay", marks: 85 },
  { name: "Rahul", marks: 45 },
  { name: "Amit", marks: 92 },
  { name: "Priya", marks: 35 },
  { name: "Karan", marks: 75 },
];

// Display all student names.
students.forEach((student) => {
  console.log(student.name);
});

// Find students who scored more than 60.
let filteredStudent = students.filter((student) => {
  return student.marks > 60;
});
console.log(filteredStudent);

// Find the student named Amit.
let studentAmit = students.find((student) => {
  return student.name === "Amit";
});
console.log(studentAmit);

// Create a new array containing only student names.
let studentNames = students.map((student) => {
  return student.name;
});
console.log(studentNames);

// Calculate the total marks.
let totalMarks = students.reduce((sum, student) => {
  return sum + student.marks;
}, 0);
console.log(totalMarks);

// Calculate the average marks.
let averageMarks = students.length > 0 ? totalMarks / students.length : 0;
console.log(averageMarks);