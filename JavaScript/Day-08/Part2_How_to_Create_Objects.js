/**
 * Part 2: How to Create Objects?
 * There are multiple ways to create objects in JavaScript.
 */

// 1. Object Literal (Most commonly used)
// This is the most common approach.
const student = {
    name: "JaydeepKumar",
    age: 25,
    course: "MERN"
}
console.log(student);

// 2. Using the new Object() syntax
const employee = new Object();

employee.name = "Prashant";
employee.age = 27;
employee.salary = 30000;

console.log(employee);