/**
 * Part 11: Practical MERN Project
 * Let's build a small product management system using everything we learned.
 */
const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    stock: 5,
    category: "Electronics",
  },
  {
    id: 2,
    name: "Mobile",
    price: 20000,
    stock: 10,
    category: "Electronics",
  },
  {
    id: 3,
    name: "Shoes",
    price: 2500,
    stock: 15,
    category: "Fashion",
  },
];

// 1. Display all products
products.forEach((product) => {
  console.log(product);
});

// 2. Find products under 25000
const affordableProducts = products.filter((product) => {
  return product.price < 25000;
});
console.log("Products under 25000:", affordableProducts);

// 3. Find product by ID
const selectedProduct = products.find((product) => {
  return product.id === 2;
});
console.log("Selected Product:", selectedProduct);

// 4. Calculate total inventory value
const totalValue = products.reduce((sum, product) => {
  return sum + product.price * product.stock;
}, 0);
console.log("Total Inventory:", totalValue);

// 5. Create a new product with updated price
const updatedProduct = products.map((product) => {
  if (product.id === 2) {
    return {
      ...product,
      price: 25000,
    };
  }
  return product;
});
console.log("Updated Product:", updatedProduct);
