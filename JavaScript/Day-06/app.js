// 1. What is a function?
// A function is a reusable block of code that performs a particular task.

// simple function
function greet() {
  console.log("Hello jaydeep");
}

greet();

// function with parameter
function sayHello(name) {
  console.log(`Hello ${name}`);
}

sayHello("JD!");
sayHello("Prashant!"); // we can call same function multiple times

// function with multiple parameter
function add(a, b) {
  console.log(`The sum is ${a + b}`);
}

add(10, 10);

// Practical Example User Registrations.
function userRegister(name, age, email) {
  console.log(`User Name is ${name}`);
  console.log(`User Age is ${age}`);
  console.log(`User Email is ${email}`);
}

userRegister("JaydeepKumar!", 25, "jd@yopmail.com");

// Without Return Statement
function subtractionWithoutReturn(a, b) {
  console.log(a - b);
}

let resultWithoutReturn = subtractionWithoutReturn(10, 5);
console.log(`Result Without Return ${resultWithoutReturn}`);

// Return statement
function subtractionWithReturn(a, b) {
  return a - b;
}

let resultWithReturn = subtractionWithReturn(10, 5);
console.log(`Result With Return ${resultWithReturn}`);

// Function Expression
// JavaScript also allows us to store functions inside variables.
const welcome = function () {
  console.log("Hello World!");
};

welcome();

// Arrow Functions
// Arrow functions are a shorter way of writing functions.

// Traditional function:
function Hey(name) {
  console.log(`Hello ${name}`);
}

Hey("Justin!");

// Arrow function:
const Hello = (name) => {
  return "Hello " + name;
};

console.log(Hello("Jayy~"));

/* 
Function Scope
Scope means where a variable can be accessed in your JavaScript program.

There are three important types:
1. Global scope.
2. Function scope.
3. Block scope. 
*/

// A. Blobal Scope.
let userName = "JaydeepKumar";

function userDetails() {
  console.log(userName);
}

userDetails();
console.log(userName);

// B. Function scope
function calculate() {
  let total = 500;
  console.log(total);
}

calculate();
// console.log(total); // total was declared inside the function. It cannot be accessed outside that function.

// C. Block scope
if (true) {
  let year = 2026;
  const birthDate = "14/05/2001";

  console.log(year);
  console.log(birthDate);
}
// console.log(year); // error
// The last line produces a ReferenceError because let and const are block-scoped.

// Function Hoisting
// This is an important JavaScript interview question.

greetings();
function greetings() {
  console.log("Hello Duniya!");
}
/*
Why does this work even though we call the function before declaring it?

Because JavaScript processes function declarations during its creation phase. This behavior is called hoisting.
*/
// But consider:

// This produces an error because the const variable cannot be accessed before initialization.
// greeting(); // error
const greeting = function () {
  console.log("Hi there!");
};
