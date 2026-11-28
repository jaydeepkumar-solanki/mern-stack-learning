/**
 * Part 12: Your Day 8 Assignments
 * Don't just copy the above code. Create your own files and solve these exercises.
 * Assignment 1 – Student Management
    Create a student object with these properties:
    - name
    - age
    - course
    - marks
    - address (nested object containing city and state)
    Tasks:
    - Display the student's name.
    - Display the city.
    - Update the marks.
    - Add an email property.
    - Delete the age property.
    - Use destructuring to extract name and course.
 */
const student = {
  name: "Jaydeep",
  age: 25,
  course: "MERN",
  marks: 80,
  address: {
    city: "Anand",
    state: "Gujarat",
  },
};
// Display the student's name.
console.log(`Student Name: ${student.name}`);

// Display the city.
console.log(`City: ${student.address?.city}`);

// Update the marks.
const updatedMarks = (student.marks = 90);
console.log("Updated Marks:", updatedMarks);

// Add an email property.
const email = (student.email = "jd@yopmail.com");
console.log("Email:", email);

// Delete the age property.
delete student.age;

// Use destructuring to extract name and course.
const { name, course } = student;
console.log(`Name:${student.name} & Course:${student.course}`);

// student object
console.log(student);
