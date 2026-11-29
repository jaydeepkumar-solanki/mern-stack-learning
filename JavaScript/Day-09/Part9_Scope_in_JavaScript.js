/**
 * 9. Scope in JavaScript
 * Scope determines where a variable can be accessed.
 * There are three important types to understand.
 */

// A. Global Scope
// A variable declared outside a function or block can be accessed from its applicable global scope.

let userName = "Jaydeep!";

function greet() {
  console.log("User Name:", userName);
}

greet();
console.log(userName);

// B. Function Scope
// A variable declared inside a function is accessible within that function.
function welcome() {
  let name = "Prashant!";
  console.log(name);
}

welcome();
// console.log(name); // This gives error

// C. Block Scope
// Variables declared with let and const inside a block are accessible only within that block.

if (true) {
  let age = 25;
  const city = "Anand";

  console.log("Age", age);
  console.log("City:", city);
}

// console.log("City", city); // This gives error
