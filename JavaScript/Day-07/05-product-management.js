/**
 * Part 5 – Real-world MERN practical example
 * Let's combine everything we have learned.
 * Imagine you are developing an e-commerce website like FatherShops.
 * Your API returns products:
 */
let products = [
  { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
  { id: 2, name: "Mobile", price: 20000, category: "Electronics" },
  { id: 3, name: "Shoes", price: 1500, category: "Fashion" },
  { id: 4, name: "Watch", price: 3000, category: "Fashion" },
  { id: 5, name: "Keyboard", price: 1000, category: "Electronics" },
];

// Task 1: Display all product names
products.forEach((product) => {
  console.log(product.name);
});

// Task 2: Get all products costing more than ₹2,000
const allProductCost = products.filter((product) => {
  return product.price > 2000;
});

console.log(allProductCost);

// Task 3: Find a particular product
const selectedProduct = products.find((product) => {
  return product.id === 3;
});

console.log(selectedProduct);

// Task 4: Increase every product price by 10%
const updatedProducts = products.map((product) => {
  return {
    ...product,
    price: product.price + (product.price * 10) / 100,
  };
});

console.log(updatedProducts);

// Task 5: Calculate the total value of all products
const total = products.reduce((sum, product) => {
    return sum + product.price;
},0);
console.log(total);

