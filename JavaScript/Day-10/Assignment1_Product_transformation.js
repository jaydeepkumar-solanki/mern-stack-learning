/**
 * Assignment 1 – Product transformation
 */
const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mouse", price: 1000 },
  { id: 3, name: "Keyboard", price: 2000 },
  { id: 4, name: "Monitor", price: 12000 },
  { id: 5, name: "Headphones", price: 3000 },
];
/**
 * Tasks:
    - Use map() to get all product names.
    - Use filter() to get products below ₹5,000.
    - Use find() to find the product with ID 4.
    - Use findIndex() to find the index of Mouse.
    - Use reduce() to calculate the total price.
    - Use sort() to arrange products from lowest to highest price.
 */

// Use map() to get all product names.
const productNames = products.map((product) => product.name);
console.log("Product Names:", productNames);

// Use filter() to get products below ₹5,000.
const affordableProducts = products.filter((product) => product.price < 5000);
console.log("Affordable Products:", affordableProducts);

// Use find() to find the product with ID 4.
const selectedProduct = products.find((product) => product.id === 4);
console.log("Selected Product:", selectedProduct);

// Use findIndex() to find the index of Mouse.
const indexOfMouse = products.findIndex((product) => product.name === "Mouse");
console.log("Index Of Mouse:", indexOfMouse);

// Use reduce() to calculate the total price.
const total = products.reduce((accumulator, product) => {
  return accumulator + product.price;
}, 0);
console.log("Total:", total);

// Use sort() to arrange products from lowest to highest price.
const sortedProduct = products.sort((a, b) => {
  return a.price - b.price;
});
console.log("Sorted Price:", sortedProduct);
