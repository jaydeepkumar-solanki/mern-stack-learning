/**
 * Part 2 – Spread Operator with Objects
 * 5. What is the spread operator?
 * The spread operator (...) expands the properties of an object.
 * Let's understand with an example.
 */
const user = {
  name: "Jaydeep!",
  age: 25,
};

const updatedUser = {
  ...user,
  city: "Vadodara",
};
console.log(updatedUser);
console.log(user);
/**
 * What happened?
 * ...user copied the enumerable properties of the user object into a new object.
 */