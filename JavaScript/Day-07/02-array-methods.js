/**
 * Part 2 – Adding, Removing and Updating Elements
 * JavaScript provides built-in array methods to manage elements.
 * 2.1 push() – Add element at the end
 */

let fruits = ["Apple","Banana","Mango"];

fruits.push("Orange");

console.log(fruits);

/**
 * 2.2 pop() – Remove element from the end
 */

fruits.pop();

console.log(fruits);

/**
 * 2.3 unshift() – Add element at the beginning
 */

fruits.unshift("Kiwi");

console.log(fruits);

/**
 * 2.4 shift() – Remove element from the beginning
 */

fruits.shift();

console.log(fruits);

/**
 * 2.5 Update an array element
 */

let students = ["Jaydeep","Prashant"];

students[0] = "JD!"; // You can directly update values using their index.

console.log(students);