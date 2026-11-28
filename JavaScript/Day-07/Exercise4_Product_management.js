/**
Create an array of 5 products with:
- id
- name
- price
- category
- stock
Requirements:
1. Display all products.
2. Find products belonging to Electronics.
3. Find products costing less than ₹5,000.
4. Increase all prices by 5%.
5. Find a product using its ID.
6. Calculate the total value of all products in stock (price × stock).
*/
const products = [
  {
    id: 1,
    name: "Iphone17",
    price: 79999,
    category: "Electronic",
    stock: 2,
  },
  {
    id: 2,
    name: "Laptop",
    price: 50999,
    category: "Electronic",
    stock: 5,
  },
  {
    id: 3,
    name: "Tshirt",
    price: 899,
    category: "Men",
    stock: 3,
  },
  {
    id: 4,
    name: "Samsumg S24",
    price: 150000,
    category: "Electronic",
    stock: 4,
  },
  {
    id: 5,
    name: "Nike Shoes",
    price: 6999,
    category: "Men",
    stock: 7,
  },
];

// Display all products.
products.forEach((product) => {
  console.log(product);
});

// Find products belonging to Electronics.
let electronicProducts = products.filter((product) => {
  return product.category === "Electronic";
});
console.log("Electronics Product ", electronicProducts);

// Find products costing less than ₹5,000.
let LessProduct = products.filter((product) => {
  return product.price < 5000;
});
console.log("Product Less Than 5000 ", LessProduct);

// Increase all prices by 5%.
let increasePrice = products.map((product) => {
  return product.price + (product.price * 5) / 100;
});
console.log("5% Increased Price", increasePrice);

// Find a product using its ID.
let Iphone17 = products.find((product) => {
  return product.id === 1;
});
console.log("Iphone17", Iphone17);

// Calculate the total value of all products in stock (price × stock).
let totalPrice = products.map((product) => {
  return product.price * product.stock;
});
console.log("Stock Wise Total Price ", totalPrice);
