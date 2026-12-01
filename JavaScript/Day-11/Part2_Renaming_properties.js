/**
 * 2. Renaming properties
 * What if you want to extract name, but your variable should be called userName?
 */
const user = {
  name: "Jaydeep",
  age: 25,
};

const { name: userName, age: userAge } = user;
console.log("User name:",userName);
console.log("User age:",userAge);
/**
 * Here:
- name = original object property.
- userName = newly created variable.
It does not rename the original object property.
 */
