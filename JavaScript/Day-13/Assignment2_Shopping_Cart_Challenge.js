/**
 * Assignment 2 – Shopping Cart Challenge
 */
const cart = [
  { id: 1, name: "Laptop", price: 50000, quantity: 1 },
  { id: 2, name: "Mouse", price: 1000, quantity: 2 },
  { id: 3, name: "Keyboard", price: 2000, quantity: 1 },
  { id: 4, name: "Monitor", price: 15000, quantity: 2 },
];
/**
 * Requirements:
1. Calculate the total cart amount using reduce().
2. Calculate the total number of items.
3. Find the most expensive product using reduce().
4. Create a new array containing only product names and quantities using map().
 */

// 1. Calculate the total cart amount using reduce().
const total = cart.reduce((total, item) => {
  return total + item.price * item.quantity;
}, 0);
console.log("Cart Total:", total);

// 2. Calculate the total number of items.
const totalItem = cart.reduce((total, item) => {
  return total + item.quantity;
}, 0);
console.log("Total Items:", totalItem);

// 3. Find the most expensive product using reduce().
const mostExpensiveProduct = cart.reduce((maxItem, item) => {
  return item.price > maxItem.price ? item : maxItem;
}, cart[0]);
console.log("Most Expensive Product:", mostExpensiveProduct);

// 4. Create a new array containing only product names and quantities using map().
const productQuantitiesAndNames = cart.map((item) => {
  const { name, quantity } = item;
  return {
    name,
    quantity,
  };
});
console.log(productQuantitiesAndNames);
