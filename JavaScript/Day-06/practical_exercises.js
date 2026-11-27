/**
 * Exercise 1 – Basic function
 * Create a function called welcome() that prints your name and your learning goal.
 */

function welcome() {
  console.log("Jaydeep!");
  console.log("My Goal is to Become Skilled Full Stack Developer.");
}

welcome();

/**
 * Exercise 2 – Parameters
 * Create a function introduce(name, age, city) and print the information.
 */

function introduce(name, age, city) {
  console.log(name);
  console.log(age);
  console.log(city);
}

introduce("Jaydeep!", 25, "Anand");

/**
 * Exercise 3 – Return
 * Create a function that accepts two numbers and returns their addition, subtraction,  multiplication and division. (You can create separate functions.)
 */

// Addition
function addition(a, b) {
  console.log(`Addition: ${a + b}`);
}

addition(10, 10);

// Substraction
function subtraction(a, b) {
  console.log(`Substraction: ${a - b}`);
}

subtraction(50, 30);

// Multiplication
function multiplication(a, b) {
  console.log(`Multiplication: ${a * b}`);
}

multiplication(5, 5);

// Division
function Division(a, b) {
  console.log(`Division: ${a / b}`);
}

Division(10, 2);

/**
 * Exercise 4 – Arrow function
 * Create an arrow function that accepts a number and returns its cube.
 */

const cube = (num) => {
  console.log(`The Cube Of ${num} is ${num ** num}`);
};

cube(3);

/**
 * Exercise 5 – Practical
 * Create a function calculateSalary(basicSalary, bonus, deduction) that returns the final salary.
 */

function calculateSalary(basicSalary, bonus, deduction) {
  let totalSalary = basicSalary + bonus - deduction;

  return totalSalary;
}

let basicSalary = 14000;

let bonus = 4000;

let deduction = 3600;

const totalSalary = calculateSalary(basicSalary, bonus, deduction);

console.log(`Total Salary: ${totalSalary}`);

/**
 * Exercise 6 – Logic building
 * Create a function that accepts an array of numbers and returns the sum of all numbers. Use a loop inside the function.
 */

function sumOfNumbers(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum;
}

const num = [1, 2, 3, 4, 5];

const sum = sumOfNumbers(num);
console.log(`The sum of all numbers: ${sum}`);
