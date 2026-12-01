/**
 * Part 4 – Optional Chaining
 * 9. Why do we need optional chaining?
 * Imagine you are fetching user information from an API.
 */
const user = {
  name: "jaydeep",
  address: {
    city: "Anand",
    state: "Gujarat",
    country: "India",
  },
};
console.log(user.address.country);
/**
 * Everything works.
 * But what if the address is missing?
 */
const newUser = {
  name: "Prashant",
};
// console.log(newUser.address.city); // TypeError: Cannot read properties of undefined (reading 'city')
/**
 * Solution: Optional chaining
 */
console.log(newUser.address?.city); // undefined
/**
 * No error!
 * Optional chaining checks whether the value before ?. is null or undefined.
 * If it is, JavaScript stops evaluating that chain and returns undefined.
 * Gujarati explanation:
 * Optional chaining એટલે કોઈ property અસ્તિત્વમાં છે કે નહીં તે check કર્યા વગર safely nested properties access કરવી.
 * Note: Optional chaining prevents certain undefined/null access errors. It does not validate the actual data or handle every possible error.
 */
