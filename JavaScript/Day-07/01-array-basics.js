/**
 * Part 1 – What is an Array?
 * array is used to store multiple values in single variable.
 */

let student = ["Jaydeep", "Prashant", "Hetal"];

console.log(student);

/**
 * 1.1 How does an array work internally?
 * Every array element has an index.
 * Important: JavaScript array indexing starts from 0, not 1.
 */

console.log(student[1]); // access element through index.

// Remember: Index = Position - 1.
// For example, the fourth element has index 3.

/**
 * 1.2 Find the array length
 */

console.log(student.length);
// length tells you how many elements are present in an array.

/**
 * Practice 1
 * Before running this code, predict the output:
 */
let fruits = ["Apple", "Banana", "Mango", "Orange"];

console.log(fruits[0]);
console.log(fruits[2]);
console.log(fruits.length);
console.log(fruits[4]); // gives undefined because index 4 is not present.