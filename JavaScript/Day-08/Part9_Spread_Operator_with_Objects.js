/**
 * Part 9: Spread Operator with Objects
 * The spread operator (...) allows you to copy and combine object properties.
 */

// 1. Copying an object
const user = {
  name: "Jaydeep!",
  age: 25,
};

const newUser = { ...user };
console.log(newUser);

// 2. Updating an object without directly modifying the original
const updatedUser = {
  ...user,
  age: 26,
};
console.log(updatedUser);
console.log(user);
// Original object remains unchanged.

// 3. Combining objects
const personalInfo = {
  name: "JD!",
  age: 25,
};

const professionalInfo = {
  role: "MERN Stack Developer.",
  experience: "2.7 Years",
};

const fullProfile = {
  ...personalInfo,
  ...professionalInfo,
};
console.log("Full Profile", fullProfile);
// Important: Object spread makes a shallow copy, not a deep copy. Nested objects may still share references.
