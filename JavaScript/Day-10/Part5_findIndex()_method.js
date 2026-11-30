/**
 * 7. findIndex() – Find the index
 * findIndex() returns the index of the first matching element.
 */
const numbers = [10, 20, 30, 40, 50];

const index = numbers.findIndex((number) => {
  return number === 400;
});
console.log(`Index is ${index}`);

// If no element matches, it returns -1.
// Example
// return number === 400; // Here element 400 is not present in numbers array.
