/**
 * 13. Day 9 Assignments
 * Don't simply copy the examples. Create your own file and solve these independently.
 * Assignment 1 – Basic Functions
 * Create four functions:
    1. add(a, b) – Addition.
    2. subtract(a, b) – Subtraction.
    3. multiply(a, b) – Multiplication.
    4. divide(a, b) – Division.
    Requirements:
    - Each function should return the result.
    - Handle division by zero.
    - Test each function with different arguments.
 */

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function devide(a, b) {
  return a / b;
}

console.log("Addition", add(10, 10));
console.log("Substraction", subtract(10, 10));
console.log("Multiplication", multiply(10, 10));
console.log("Division", devide(10, 0));

/**
 * Output
    Addition 20
    Substraction 0
    Multiplication 100
    Division Infinity
 */
