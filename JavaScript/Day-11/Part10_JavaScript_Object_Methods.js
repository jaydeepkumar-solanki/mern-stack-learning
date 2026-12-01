/**
 * Part 5 – JavaScript Object Methods
 * 10. Object.keys()
 * Returns all property names as an array.
 */
const user = {
  name: "Jaydeep",
  age: 25,
  city: "Anand",
};

console.log("User Object Keys:", Object.keys(user));

/**
 * 11. Object.values()
 * Returns all property values as an array.
 */
console.log("User Object Values:", Object.values(user));

/**
 * 12. Object.entries()
 * Returns properties as key-value pairs.
 */
console.log("User Key-value Pair:", Object.entries(user));
