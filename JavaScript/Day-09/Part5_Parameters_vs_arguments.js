/**
 * 5. Parameters vs Arguments
 * This is a very common interview question.
 * Here:
    - price and quantity are parameters.
    - 100 and 5 are arguments.
 */

function calculatePrice(price, quantity) {
  return price * quantity;
}

console.log(calculatePrice(100, 5));

/**
 * Default parameters
   You can also provide default values.
 */
function greet(name = "Guest") {
  console.log(name);
}
greet(); // take default value
greet("JD!");

/**
 * Rest parameters
 * What if you don't know how many arguments will be passed?
 */
// The ...numbers syntax collects the arguments into an array.
function calculateSum(...numbers) {
  let total = 0;
  for (let number of numbers) {
    total += number;
  }
  return total;
}
console.log(calculateSum(10, 20));
console.log(calculateSum(10, 20, 30, 40));
