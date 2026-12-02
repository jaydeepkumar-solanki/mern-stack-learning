/**
 * Assignment 1 – User Data Conversion
 * Create a user object with name, email, age, skills, and address.
    - Convert it into JSON.
    - Print its data type.
    - Convert it back into an object.
    - Access its nested address.
 */
const user = {
  name: "Jaydeep",
  email: "jd@yopmail.com",
  age: 25,
  skills: ["PHP", "Laravel", "React JS", "MongoDB", "Express JS", "Node JS"],
  address: {
    city: "Anand",
    state: "Gujarat",
    country: "India",
  },
};

// - Convert it into JSON.
const userJson = JSON.stringify(user);
console.log("User JSON:", userJson);

// - Print its data type.
console.log("User JSON Type:", typeof userJson);

// - Convert it back into an object.
const userObject = JSON.parse(userJson);
console.log("User Object:", userObject);

// - Access its nested address.
const {
  address: { city, state, country },
} = userObject;
console.log(`City:${city}, State:${state}, Country:${country}`);
