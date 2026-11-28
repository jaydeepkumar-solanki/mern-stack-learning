/**
 * Part 6: Array of Objects
 * Suppose you are building an e-commerce website.
 * You have multiple products.
 * Instead of creating multiple individual objects, you can create an array containing objects.
 */
let products = [
  { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
  { id: 2, name: "Mobile", price: 20000, category: "Electronics" },
  { id: 3, name: "Shoes", price: 1500, category: "Fashion" },
  { id: 4, name: "Watch", price: 3000, category: "Fashion" },
  { id: 5, name: "Keyboard", price: 1000, category: "Electronics" },
];

// Accessing data
console.log(products[0]);
console.log(products[0].name);
console.log(products[1].price);
console.log(products[2].category);

// Loop through an array of objects
products.forEach((product) => {
  console.log(`Product ${product.id}:`, product);
});

// Using map()
const productNames = products.map((product) => {
  return product.name;
});
console.log("Product Names:", productNames);

// Find products costing less than ₹25,000.
const underTwentyfiveThousand = products.filter((product) => {
  return product.price < 25000;
});
console.log("Under Twenty Five Thousan Products:", underTwentyfiveThousand);

// Using find()
// Find a product with ID 2.
const mobile = products.find((product) => {
  return product.id === 2;
});
console.log("Product ID:2",mobile);
