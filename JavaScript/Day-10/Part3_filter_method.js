/**
 * 5. filter() – Filter data based on conditions
 * What does it do?
 * filter() creates a new array containing only elements that satisfy a condition.
 */

// Example:
const numbers = [10, 15, 20, 25, 30, 35];

const evenNumbers = numbers.filter((number) => {
  return number % 2 === 0;
});
console.log("Even Numbers:", evenNumbers);

/**
 * Real-world e-commerce example
 * Show products that cost less than ₹10,000.
 */
const products = [
  { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
  { id: 2, name: "Mobile", price: 20000, category: "Electronics" },
  { id: 3, name: "Shoes", price: 3000, category: "Fashion" },
  { id: 4, name: "Watch", price: 5000, category: "Fashion" },
  { id: 5, name: "Keyboard", price: 2000, category: "Electronics" },
];

const affordableProducts = products.filter((product) => {
  return product.price < 10000;
});
console.log("Affordable Products:", affordableProducts);
/**
 * Gujarati: filter() condition check કરે છે. Condition true હોય તે elements નવી array માં આવે છે.
 */
