/**
 * Part 4: Adding, Updating and Deleting Properties
 * This is important when working with API data and application forms.
 */

// 1. Adding a new property
const user = {
  name: "Jaydeep",
  age: 25,
};

user.city = "Anand";

console.log(user);

// 2. Updating an existing property
user.age = 26;

console.log(user);

// 3. Deleting a property
delete user.city;

console.log(user);

// Remember: const prevents reassignment of the object variable, but it does not prevent modifying its properties.
const person = {
  name: "jay",
};

person.name = "JD"; // allowed
//person = {}; // error
console.log(person);