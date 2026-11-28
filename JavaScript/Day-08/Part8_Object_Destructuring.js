/**
 * Part 8: Object Destructuring
 * This is an important ES6 feature used frequently in React and Node.js.
 */
const student = {
  name: "Jaydeep",
  age: 25,
  course: "MERN",
};
// Normally, we access properties like this:
// const name = student.name;
// const age = student.age;
// const course = student.course;

// But we can simplify this using destructuring.
const { name, age, course } = student;
console.log(name);
console.log(age);
console.log(course);

// Renaming variables
const { name: studentName } = student;
console.log(studentName);

// Default values
// This is useful when an API response might not contain a particular property.
const { city = "vadodara" } = student;
console.log(city);
