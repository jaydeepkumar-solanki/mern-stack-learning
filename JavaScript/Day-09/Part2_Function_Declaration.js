/**
 * 2.Function Declaration
 * This is the traditional way of creating a function.
 */

// Syntax
function functionName() {
  // your code
}

// Example
function greetUser() {
  console.log("Hello, Good Morning!");
}
/**
 * Notice something important:
 * Creating a function does not automatically execute it.
 * You must call it:
 */
greetUser();
greetUser();
greetUser();

/**
 * Important concept: Function Hoisting
 * Consider:
 */
sayHello();
function sayHello() {
  console.log("Hello World!");
}
/**
 * JavaScript allows function declarations to be called before their declaration because of function hoisting.
 * This is different from many other ways of creating functions.
 */
