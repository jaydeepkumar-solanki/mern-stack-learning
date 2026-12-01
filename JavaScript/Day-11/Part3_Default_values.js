/**
 * 3. Default values
 * What happens if a property doesn't exist?
 */
const user = {
  name: "Jaydeep!",
};

const { name, age = 25 } = user;
console.log("Name:", name);
console.log("Age:", age);

console.log(user); // here original object remain same,its not add the age property in user.
/**
 * JavaScript uses the default value when the property is missing or undefined.
 * Note: If the property exists with null, the default value will not be used.
 */
