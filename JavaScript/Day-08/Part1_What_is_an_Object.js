/**
 * Part 1: What is an Object?
 * Imagine you are building an application for a restaurant.
 * You want to store information about a particular food item:
    - Name: Pizza
    - Price: ₹250
    - Category: Fast Food
    - Available: Yes
    How can we store this information?
    We could use separate variables:
 */
let productName = "Pizza";
let productPrice = 250;
let productCategory = "Fast Food";
let isAvailable = true;

/**
 * But what happens when we have 100 products?
 * Managing separate variables becomes difficult.
 * Solution: JavaScript Objects.
 * An object allows us to store related information together in key-value pairs.
 */
const product = {
  name: "Pizza",
  price: 250,
  category: "Fast Food",
  isAvailable: true,
};
console.log("Product Object", product);
