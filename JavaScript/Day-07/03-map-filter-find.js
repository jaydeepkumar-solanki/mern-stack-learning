/**
 * Part 3 – Important Array Methods for React and MERN
 * Now we are moving to the most important part of today's lesson.
 * You will use these methods frequently when working with React and API data.
 * 3.1 forEach() – Loop through an array
 * Suppose you have five students and want to print their names.
 */

let students = ["Jaydeep", "Prashant", "Prakash"];

students.forEach(function (student) {
  console.log(student);
});

/**
 * Behind the scenes:
 * forEach() starts from index 0.
 * It takes the current element.
 * Executes the callback function.
 * Moves to the next element.
 * stops when all elements are processed.
 * Remember: forEach() does not return a new array.
 */

/**
 * 3.2 map() – Create a new array
 * Suppose you have product prices:
 */

let prices = [100, 200, 300, 400, 500];

/**
 * You want to increase every price by ₹50.
 * Using a normal loop:
 */

let updatedPrice = [];
for (let i = 0; i < prices.length; i++) {
  updatedPrice.push(prices[i] + 50);
}
console.log(updatedPrice);

/**
 * Using map():
 */

let updatedPriceUsingMap = prices.map((price) => {
  return price + 50;
});

console.log(updatedPriceUsingMap);

/**
 * 3.3 filter() – Get elements based on a condition
 * Suppose you have these prices:
 * let prices = [100, 200, 300, 400, 500];
 * You only want products costing more than ₹200.
 */

const expensivePrices = prices.filter((price) => {
  return price > 200;
});

console.log(expensivePrices);

/**
 * 3.4 find() – Find one matching element
 * Suppose you have:
 * let students = ["Jaydeep", "Prashant", "Prakash"];
 */

let result = students.find((student) => {
  return student === "Prashant";
});

console.log(result);
/**
 * Important difference:
 * filter() returns an array of all matching elements.
 * find() returns the first matching element.
 * If no element matches, find() returns undefined.
 * Understand the difference
 */
let numbers = [10, 20, 30, 20, 40];

console.log(numbers.forEach((n) => n * 2)); // return  undefined
console.log(numbers.map((n) => n * 2)); // return new array
console.log(numbers.filter((n) => n > 20)); // return filtered array
console.log(numbers.find((n) => n > 20)); // return First matching element
