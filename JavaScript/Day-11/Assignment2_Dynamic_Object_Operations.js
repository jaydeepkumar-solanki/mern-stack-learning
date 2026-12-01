/**
 * Assignment 2 – Dynamic Object Operations
 * Create this object:
 */
const product = {
  id: 1,
  name: "Laptop",
  price: 55000,
  category: "Electronics",
  stock: 10,
};
/**
 * Requirements:
1. Extract id and name.
2. Use rest to collect all remaining properties.
3. Use Object.keys() to get all property names.
4. Use Object.values() to get all values.
5. Use Object.entries() to display all key-value pairs.
6. Create a function updateProduct() that accepts an object, property name, and new value.
7. Update the price dynamically using computed property names.
 */

// 1. Extract id and name.
const { id, name } = product;
console.log(`ID: ${id} Name: ${name}`);

// 2. Use rest to collect all remaining properties.
const { id: ID, name: Name, ...remainingDetails } = product;
console.log(remainingDetails);

// 3. Use Object.keys() to get all property names.
console.log(Object.keys(product));

// 4. Use Object.values() to get all values.
console.log(Object.values(product));

// 5. Use Object.entries() to display all key-value pairs.
console.log(Object.entries(product));
// Object.entries(product).forEach(([key, val]) => {
//   console.log(`${key}: ${val} `);
// });

// 6. Create a function updateProduct() that accepts an object, property name, and new value.
const updateProduct = (object, propertyName, newValue) => {
  return {
    ...object,
    [propertyName]: newValue,
  };
};

const updatedProduct = updateProduct(product, "price", 90000);
console.log("Updated Product:",updatedProduct);
console.log(product.price);        
// 7. Update the price dynamically using computed property names.
const key = "price";

const product3 = {
  ...product,
  [key]: 60000,
};
console.log(product3);
