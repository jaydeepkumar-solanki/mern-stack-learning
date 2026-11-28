/**
 * Part 5: Nested Objects
 * Now let's understand a very important concept.
 * An object can contain another object.
 */
// Example: A user has an address.
const user = {
  name: "Jaydeep",
  age: 25,
  address: {
    city: "Anand",
    state: "Gujarat",
    country: "India",
  },
};

console.log(user.name);
console.log(user.age);
console.log(user.address.city);
console.log(user.address.state);
console.log(user.address.country);

// Updating nested properties
user.address.city = "Vadodara";

console.log(user.address.city);

/**
 * Accessing properties safely with Optional Chaining
 * Imagine that a user doesn't have an address.
 */

const employee = {
  name: "Prashant",
//   address: {
//     city: "Petlad",
//   },
};

// console.log(employee.address.city);
// This produces an error because address is undefined.

// Use optional chaining:
console.log(employee.address?.city);
// This is particularly useful when handling API responses.
