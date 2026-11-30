/**
 * 6. find() – Find a specific element
 * What does it do?
 * find() returns the first element that satisfies the given condition.
 */
// Example:
const numbers = [10, 20, 30, 40, 50];

const retult = numbers.find((number) => {
  return number > 25;
});
console.log("Number:", retult);

/**
 * Real-world example
 * Find a product using its ID.
 */

const products = [
  { id: 1, name: "watch", price: 5999 },
  { id: 2, name: "shoes", price: 13500 },
  { id: 3, name: "Tshirt", price: 1499 },
];

const selectedProduct = products.find((product) => {
  return product.id === 2;
});

console.log("Selected Product:", selectedProduct);
