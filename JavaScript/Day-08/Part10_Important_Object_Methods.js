/**
 * Part 10: Important Object Methods
 * JavaScript provides built-in methods for working with objects.
    Object.keys()	Returns all keys
    Object.values()	Returns all values
    Object.entries()	Returns key-value pairs
    Object.assign()	Copies properties
    Object.hasOwn()	Checks whether an object owns a property
 */

const employee = {
  name: "Jaydeep!",
  age: 25,
  Department: "IT",
};

console.log("Object Keys:", Object.keys(employee));
console.log("Object Values:", Object.values(employee));
console.log("Object Key & Value:", Object.entries(employee));
console.log("Object Copies Properties:", Object.assign(employee));
console.log(
  "Object Checks whether an object owns a property",
  Object.hasOwn(employee, "name"),
);
