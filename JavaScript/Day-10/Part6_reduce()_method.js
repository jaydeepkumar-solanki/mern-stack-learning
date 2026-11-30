/**
 * 8. reduce() – One of the most important methods
 * This method is slightly different from the others.
 * What does it do?
 * reduce() processes all array elements and combines them into a single result.
 */

// For example, calculate the total of these numbers:
const numbers = [10, 20, 30, 40];

const total = numbers.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0);
console.log("Total of numbers:", total);

/**
 * Understand the behind-the-scenes execution
 * This is the most important part.
    reduce() accepts:
    - accumulator: Stores the result from previous iterations.
    - currentValue: Current array element.
    - 0: Initial accumulator value.
 */

// Real-world example: Shopping cart total
const cart = [
  { name: "Laptop", price: 50000, quantity: 1 },
  { name: "Mouse", price: 1000, quantity: 2 },
  { name: "Keyboard", price: 2000, quantity: 1 },
];

const cartTotal = cart.reduce((accumulator, currentValue) => {
  return accumulator + currentValue.price * currentValue.quantity;
}, 0);
console.log("Cart Total:", cartTotal);
// This is a common use case in shopping cart applications.
// Gujarati: reduce() એટલે બધા elements ને process કરીને એક final result મેળવવો.