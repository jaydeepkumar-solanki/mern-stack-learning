/**
 * 4. map() – Transform array elements
    What does it do?
    map() transforms each element and returns a new array.
 */
// Example:
const numbers = [10, 20, 30, 40, 50];

const doubleNumbers = numbers.map((number) => {
  return number * 2;
});
console.log("Double Number", doubleNumbers);

// Suppose you want to display only product names.
const products = [
  { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
  { id: 2, name: "Mobile", price: 20000, category: "Electronics" },
  { id: 3, name: "Shoes", price: 3000, category: "Fashion" },
  { id: 4, name: "Watch", price: 5000, category: "Fashion" },
  { id: 5, name: "Keyboard", price: 2000, category: "Electronics" },
];

const productNames = products.map((product) => {
  return product.name;
});
console.log("Product Name:", productNames);
/**
 * Gujarati: map() એટલે દરેક element માં ફેરફાર કરીને નવી array બનાવવી.
 * Remember: Original array remains unchanged unless your callback itself modifies shared objects.
 */
