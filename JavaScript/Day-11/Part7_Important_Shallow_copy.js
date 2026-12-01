/**
 * 7. Important: Shallow copy
 */
const user = {
  name: "Jaydeep",
  address: {
    city: "Ahmedabad",
  },
};

const copiedUser = { ...user };
copiedUser.name = "JD!";
// copiedUser.address.city = "Vadodara";

console.log("Copied User:", copiedUser);
/**
 * Surprisingly, the original user's city also changes!
 * Why?
 * Because spread creates a shallow copy, not a deep copy.
 * Both objects reference the same nested address object.
 */

// To avoid modifying the nested object:
const copiedUser1 = {
  ...user,
  address: {
    ...user.address,
    city: "Vadodara",
  },
};
console.log("Copied User1", copiedUser1);
console.log("Original User:", user);
