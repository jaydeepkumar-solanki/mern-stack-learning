/**
 * Assignment 2 – Shopping cart
 */
const cart = [
  { name: "Laptop", price: 50000, quantity: 1 },
  { name: "Mouse", price: 1000, quantity: 2 },
  { name: "Keyboard", price: 2000, quantity: 2 },
  { name: "Monitor", price: 12000, quantity: 1 },
];
/**
 * Tasks:
    1. Calculate the total cart amount using reduce().
    2. Find products with quantity greater than 1.
    3. Extract all product names using map().
    4. Check whether any product costs more than ₹40,000 using some().
    5. Check whether every product costs more than ₹500 using every().
 */

// Calculate the total cart amount using reduce().
const totalCart = cart.reduce((accumulator, item) => {
  return accumulator + item.price * item.quantity;
}, 0);
console.log("Cart Total:", totalCart);

// Find products with quantity greater than 1.
const multipleQuantityProducts = cart.filter((item) => {
  return item.quantity > 1;
});
console.log("Multiple Quantity Products:", multipleQuantityProducts);

// Extract all product names using map().
const productNames = cart.map((item) => item.name);
console.log("Product Names:", productNames);

// Check whether any product costs more than ₹40,000 using some().
const hasExpensiveProduct = cart.some((item) => {
  return item.price > 40000;
});
console.log("Has Expensive Product:", hasExpensiveProduct);

// Check whether every product costs more than ₹500 using every()
const allProductsAbove500 = cart.every((item) => {
  return item.price > 500;
});
console.log("All Products Above 500:", allProductsAbove500);
