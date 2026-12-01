/**
 * 6. Updating an existing object property
 * This is extremely important in React.
 */

const user = {
  name: "Jaydeep",
  age: 25,
  city: "Ahmedabad",
};

const updatedUser = {
  ...user,
  age: 26,
};

console.log("Updated User:", updatedUser);
console.log("User", user);
console.log(user === updatedUser);
/**
 * Why did age become 26?
 * Because JavaScript processes object properties from left to right.
 * First, ...user copies all existing properties.
 * Then age: 26 overwrites the existing age property.
 * Gujarati explanation:
 * Spread operator થી existing object ની properties copy કરી શકીએ છીએ અને નવી properties add અથવા existing properties update કરી શકીએ છીએ.
 */
