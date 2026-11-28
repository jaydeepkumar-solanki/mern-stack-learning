/**
 * Part 3: Accessing Object Properties
 * There are two important ways to access properties.
 */

// 1. Dot Notation
const student = {
  name: "JaydeepKumar",
  age: 25,
  course: "MERN Stack",
  city: "Anand",
};
console.log(student.name);
console.log(student.age);
console.log(student.course);

// 2. Bracket Notation
console.log(student["city"]);

/**
 * What is the difference?
 * Dot notation uses the property name directly.
 * Bracket notation is especially useful when the property name is stored inside a variable.
 */

const property = "name";
console.log(student[property]);
console.log(student.property); // undefined

/**
 * Why?
 * Because student.property searches for a property literally named "property".
 * Whereas student[property] uses the variable's value, "name".
 */

// Practice: Predict the output
const employee = {
  name: "Jay",
  salary: 30000,
  role: "Developer",
};

const key = "salary";

console.log(employee.name);
console.log(employee[key]);
console.log(employee.key); // undefined
