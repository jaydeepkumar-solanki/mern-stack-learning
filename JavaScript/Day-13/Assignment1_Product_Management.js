/**
 * Assignment 1 – Product Management
 */
const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    category: "Electronics",
    inStock: true,
  },
  { id: 2, name: "Mouse", price: 1000, category: "Electronics", inStock: true },
  { id: 3, name: "Chair", price: 5000, category: "Furniture", inStock: false },
  {
    id: 4,
    name: "Keyboard",
    price: 2000,
    category: "Electronics",
    inStock: true,
  },
  { id: 5, name: "Table", price: 8000, category: "Furniture", inStock: true },
];
/**
 * Perform these operations:
1. Use map() to get all product names.
2. Use filter() to get products whose price is greater than ₹2,000.
3. Use filter() to get only available products.
4. Use reduce() to calculate the total price of all products.
5. Use find() to find the product with ID 3.
6. Use some() to check whether any product is out of stock.
7. Use every() to check whether all products cost more than ₹500.
 */

// 1. Use map() to get all product names.
const productNames = products.map((product) => product.name);
console.log("Product Names:", productNames);

// 2. Use filter() to get products whose price is greater than ₹2,000.
const expensiveProducts = products.filter((product) => product.price > 2000);
console.log("Expensive Products:", expensiveProducts);

// 3. Use filter() to get only available products.
const availableProducts = products.filter((product) => product.inStock);
console.log("Available Products:", availableProducts);

// 4. Use reduce() to calculate the total price of all products.
const total = products.reduce((total, product) => {
  return total + product.price;
}, 0);
console.log("Products Total:", total);

// 5. Use find() to find the product with ID 3.
const selectedProduct = products.find((product) => product.id === 3);
console.log("Selected Product:", selectedProduct);

// 6. Use some() to check whether any product is out of stock.
const outOfStockProduct = products.some((product) => !product.inStock);
console.log("Out Of Stock Product:", outOfStockProduct);

// 7. Use every() to check whether all products cost more than ₹500.
const costMoreThan500 = products.every((product) => product.price > 500);
console.log("Cost More Than 500 Products:", costMoreThan500);
