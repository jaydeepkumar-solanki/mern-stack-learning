/**
 * Part 3 – Rest Operator with Objects
 * 8. What is the rest operator?
 * The rest operator also uses three dots (...).
 * But its purpose is different.
    - Spread: expands properties.
    - Rest: collects remaining properties.
 */
// Example:
const user = {
  name: "Jaydeep",
  age: 25,
  city: "Ahmedabad",
  profession: "Developer",
};
const { name, ...otherDetails } = user;
// JavaScript extracts name and collects all remaining properties into otherDetails.
console.log(name);
console.log(otherDetails);
