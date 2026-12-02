/**
 * Assignment 2 – Product Management
 * Create an array containing three products.
 * Each product should have:
    - id
    - name
    - price
    - category
    - inStock

    Convert the complete array into a JSON string and then back into a JavaScript array.

    Print the name of the second product.
 */
const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    category: "Electronic",
    inStock: true,
  },
  {
    id: 2,
    name: "Nike Shoes",
    price: 5000,
    category: "Fashion",
    inStock: false,
  },
  {
    id: 3,
    name: "Iphone17",
    price: 79999,
    category: "Electronic",
    inStock: true,
  },
];

// Convert the complete array into a JSON string and then back into a JavaScript array.
const productJson = JSON.stringify(products);
console.log("Product JSON:", productJson);
console.log(typeof productJson);

const productObject = JSON.parse(productJson);
console.log("Product Object:", productObject);
console.log(typeof productObject);

// Print the name of the second product.
console.log("Second Product:", productObject[1].name);
