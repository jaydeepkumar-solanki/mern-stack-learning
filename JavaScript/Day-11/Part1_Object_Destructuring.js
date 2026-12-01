/**
 * Today, we're moving forward with Advanced JavaScript Objects.
 * Objects are extremely important in MERN development because almost everything you'll   work with involves objects:
    - React component props and state
    - API request and response data
    - MongoDB documents
    - Express.js request objects
    - User authentication data
    - Configuration and environment settings
 */

/**
 * Part 1 – Object Destructuring
 * 1. What is destructuring?
 * Suppose you have a user object:
 */
const user = {
  name: "Jaydeep",
  age: 25,
  city: "Ahmedabad",
  profession: "Developer",
};
// Normally, if you want to access individual properties:
const userName = user.name;
const userAge = user.age;
const userCity = user.city;

console.log(userName);
console.log(userAge);
console.log(userCity);
// This works perfectly.
// But JavaScript provides a shorter and cleaner approach called Object Destructuring.

const { name, age, city, profession } = user;
console.log("userName:", name);
console.log("userAge:", age);
console.log("userCity:", city);
console.log("userProfession:", profession);

/**
 * How does it work behind the scenes?
 * When JavaScript executes:
 * JavaScript extracts the properties from the object and creates variables with matching names.
    Gujarati explanation:
    Destructuring એટલે object માંથી required properties કાઢીને અલગ variables માં store કરવી.
 */
