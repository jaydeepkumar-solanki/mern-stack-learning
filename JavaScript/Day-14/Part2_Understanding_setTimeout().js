/**
 * 2. Understanding setTimeout()
 */

//syntax
// setTimeout(callback, delay);

//example
function greet() {
  console.log("Hello Jaydeep!");
}

setTimeout(greet, 2000);

console.log("Welcome to JavaScript");

/**
 * Explanation:
    1. setTimeout() schedules the greet function.
    2. JavaScript executes the next statement.
    3. After approximately 3 seconds, the callback becomes eligible to execute.
    Important: 3000 milliseconds = 3 seconds.
 */
