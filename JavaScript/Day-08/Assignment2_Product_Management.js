/**
 * Assignment 2 – Product Management
 * Create an array of at least five product objects.
    Each product must contain:
    - id
    - name
    - price
    - category
    - stock
    Tasks:
    - Display all product names.
    - Find products with prices above ₹5,000.
    - Find a product using its ID.
    - Calculate the total stock.
    - Calculate total inventory value.
    - Increase every product's price by 10%.
    - Create a new object containing all products from the original array.
 */
const products = [
  { id: 1, name: "Iphone17", price: 79999, category: "Electronic", stock: 5 },
  { id: 2, name: "Laptop", price: 50000, category: "Electronic", stock: 2 },
  { id: 3, name: "Tshirt", price: 999, category: "Fashion", stock: 4 },
  {
    id: 4,
    name: "Refrigerator",
    price: 49999,
    category: "Electronic",
    stock: 1,
  },
  { id: 5, name: "US Polo Shirt", price: 1499, category: "Fashion", stock: 3 },
];

// Display all product names.
products.forEach((product) => {
  console.log(product.name);
});

// Find products with prices above ₹5,000.
const expensiveProduct = products.filter((product) => {
  return product.price > 5000;
});
console.log("Expensive Product", expensiveProduct);

// Find a product using its ID.
const selectedProduct = products.filter((product) => {
  return product.id === 3;
});
console.log("Selected Product", selectedProduct);

// Calculate the total stock.
const totalStock = products.reduce((sum, product) => {
  return sum + product.stock;
}, 0);
console.log("Total Stock", totalStock);

// Calculate total inventory value.
const totalPrice = products.reduce((sum, product) => {
  return sum + product.price * product.stock;
}, 0);
console.log("Total Price", totalPrice);

// Increase every product's price by 10% (returns new objects)
const updatedProducts = products.map((product) => ({
  ...product,
  price: product.price + (product.price * 10) / 100,
}));
console.log("Updated Products Price:", updatedProducts);

// Create a new object containing all products from the original array.
const newProduct = products.map((product) => {
  return {
    ...product,
  };
});
console.log("New Product:", newProduct);
