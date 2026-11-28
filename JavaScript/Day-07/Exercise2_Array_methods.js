/**
 * Exercise 2 – Array methods
 * Create an array:
 */
let numbers = [10, 25, 30, 45, 50, 65, 70];
/**
 * Requirements:
    Print all numbers using forEach().
    Create a new array using map() where every number is multiplied by 2.
    Filter numbers greater than 40.
    Find the first number greater than 50.
    Calculate the sum using reduce().
 */

// Print all numbers using forEach().
numbers.forEach((num) => {
  console.log(num);
});

// Create a new array using map() where every number is multiplied by 2.
let updatedNumber = numbers.map((num) => {
  return num * 2;
});
console.log(updatedNumber);

// Filter numbers greater than 40.
let filteredNumbers = numbers.filter((num) => {
  return num > 40;
});
console.log(filteredNumbers);

// Find the first number greater than 50.
let firstNumber = numbers.find((num) => {
  return num > 50;
});
console.log(firstNumber);

// Calculate the sum using reduce().
let sum = numbers.reduce((sum,num)=>{
    return sum + num;
},0)
console.log(sum);