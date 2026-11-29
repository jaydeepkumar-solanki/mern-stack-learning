/**
 * Assignment 2 – Student Management
 * Create an array of student objects.
 */

const students = [
  { name: "Rahul", marks: 85 },
  { name: "Jay", marks: 45 },
  { name: "Amit", marks: 92 },
  { name: "Priya", marks: 35 },
  { name: "Neha", marks: 76 },
];

/**
 * Create these functions:
    1. getPassedStudents() – Return students with marks greater than or equal to 40.
    2. getFailedStudents() – Return students with marks below 40.
    3. calculateAverage() – Calculate average marks.
    4. getTopper() – Return the student with the highest marks.
    Hint: Use filter(), reduce() and sort() or reduce().
 */

const getPassedStudents = () => {
  return students.filter((student) => student.marks >= 40);
};

const getFailedStudents = () => {
  return students.filter((student) => student.marks < 40);
};

const calculateAverage = () => {
  const totalMarks = students.reduce((sum, student) => {
    return sum + student.marks;
  }, 0);

  return totalMarks / students.length;
};

const getTopper = () => {
  return students.reduce((topper, student) => {
    return student.marks > topper.marks ? student : topper;
  });
};

// Execute functions
console.log("Passed Students:", getPassedStudents());
console.log("Failed Students:", getFailedStudents());
console.log("Average Marks:", calculateAverage());
console.log("Topper:", getTopper());
