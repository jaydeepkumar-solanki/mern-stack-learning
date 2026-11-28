/**
 * 3. Function Expression
 * A function can also be stored inside a variable.
 * Example:
 */

const greetUser = function () {
  console.log("Welcome!");
};
/**
 * Here:
    - greetUser is a variable.
    - function () is an anonymous function.
    - The variable stores the function.
 */
greetUser();

// Important difference
// Function Declaration
sayHello();
function sayHello() {
  console.log("Hello");
}
// This works.

// but

// Function Expression
sayHey();
const sayHey = function () {
  console.log("Hello");
};
// This gives an error because the variable is accessed before initialization.