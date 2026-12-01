/**
 * Assignment 1 – User Profile Management
 * Create a user object:
 */
const user = {
  id: 101,
  name: "Jaydeep",
  email: "jaydeep@gmail.com",
  age: 25,
  address: {
    city: "Ahmedabad",
    state: "Gujarat",
    country: "India",
  },
  skills: ["PHP", "Laravel", "JavaScript"],
};
/**
 * Requirements:
    1. Extract name, email, and age using destructuring.
    2. Extract city and state using nested destructuring.
    3. Rename name to userName.
    4. Set a default value for profession as "Developer".
    5. Create a copied object and update the age to 26.
    6. Add a new property called experience without modifying the original object.
 */

// 1. Extract name, email, and age using destructuring.
const { name, email, age } = user;
console.log(`Name:${name} Email:${email} Age:${age}`);

// 2. Extract city and state using nested destructuring.
const {
  address: { city, state },
} = user;
console.log(`City:${city} State:${state}`);

// 3. Rename name to userName.
const { name: userName } = user;
console.log(`User Name:${userName}`);

// 4. Set a default value for profession as "Developer".
const { profession = "Developer" } = user;
console.log(`Profession:${profession}`);

// 5. Create a copied object and update the age to 26.
const copiedUser = {
  ...user,
  age: 26,
};
console.log("Copied User:", copiedUser);

// 6. Add a new property called experience without modifying the original object.
const updatedUser = {
  ...user,
  experience: "2.7 Years",
};
console.log("Updated User: ", updatedUser);
console.log("Original User: ", user);
