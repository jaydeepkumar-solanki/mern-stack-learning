/**
 * 8. Higher-Order Functions
 * A higher-order function is a function that:
 * Accepts another function as an argument, OR Returns another function.
 * You already encountered this concept in callbacks.
 * Let's understand using arrays.
 */

// Example: map()
const prices = [100, 200, 300, 400];

const updatedPrice = prices.map((price) => {
  return price + 50;
});

console.log("Updated Price:", updatedPrice);
// map() executes the callback for every array element and returns a new array.

// Example: filter()
const products = [
  { name: "Coffee", price: 100 },
  { name: "Pizza", price: 250 },
  { name: "Burger", price: 150 },
  { name: "Sandwich", price: 200 },
];

const expensiveProducts = products.filter((product) => {
  return product.price >= 200;
});
console.log("Expensive Product:", expensiveProducts);

// Example: reduce()
const totalPrice = prices.reduce((sum, price) => {
  return sum + price;
}, 0);
console.log("Total Price:", totalPrice);

/**
 * Understand these three methods:
 
    Method	            Purpose	                         Returns
    
    map()	            Transform elements	             New array

    filter()	        Select matching elements	     New array

    reduce()	        Combine elements	             Accumulated value

    These are used constantly when developing React applications.
 */