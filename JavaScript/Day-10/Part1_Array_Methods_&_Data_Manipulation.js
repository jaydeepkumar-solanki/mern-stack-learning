/**
 * JavaScript Advanced Array Methods & Data Manipulation
 * 1. Today's learning objectives
    By the end of Day 10, you should understand:
    1. forEach() – execute a function for every array element.
    2. map() – transform array elements.
    3. filter() – filter data based on conditions.
    4. find() – find a particular element.
    5. findIndex() – find an element's index.
    6. reduce() – calculate a single result from an array.
    7. some() – check whether at least one element matches.
    8. every() – check whether all elements match.
    9. sort() – sort array elements.
    10. Method chaining – combine multiple array methods.
 */

/**
 * 2. First understand the concept
 * Imagine you are developing an e-commerce website like FatherShops.
 * Your backend sends this product data:
 */
const products = [
  { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
  { id: 2, name: "Mobile", price: 20000, category: "Electronics" },
  { id: 3, name: "Shoes", price: 3000, category: "Fashion" },
  { id: 4, name: "Watch", price: 5000, category: "Fashion" },
  { id: 5, name: "Keyboard", price: 2000, category: "Electronics" },
];

/**
 * Now imagine you need to:
- Display only product names.
- Display products below ₹10,000.
- Find a product using its ID.
- Calculate the total price of all products.
- Sort products by price.
You could write loops for everything.
But JavaScript provides built-in array methods that make these tasks easier and cleaner.
Let's understand each one.
 */

/**
 * 3. forEach() – Execute for every element
    What does it do?
    forEach() executes a callback function once for every element in an array.
 */
// Example
const numbers = [10, 20, 30, 40, 50];

numbers.forEach((value,index) => {
  console.log(`Value:${value} & Index:${index}`);
});
