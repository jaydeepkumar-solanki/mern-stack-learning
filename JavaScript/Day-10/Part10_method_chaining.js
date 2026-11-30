/**
 * 12. Method chaining – Combine multiple methods
 * Now let's combine what we have learned.
 * Suppose we want to:
    Find products costing less than ₹10,000.
    Extract their names.
    Display them in alphabetical order.
 */
// Instead of writing separate loops:
const products = [
  { id: 1, name: "watch", price: 5999 },
  { id: 2, name: "shoes", price: 13500 },
  { id: 3, name: "Tshirt", price: 1499 },
];

const sortedProduct = products
  .filter((product) => product.price < 10000)
  .map((product) => product.name)
  .sort();
console.log("Sorted Products:", sortedProduct);
// Gujarati: Method chaining એટલે એક method નું returned result બીજી method માં pass કરવું.
