/**
 * 10. every() – Check all elements
 * Returns true only if every element satisfies the condition.
 */

const numbers = [10, 20, 30, 40];
const result = numbers.every((number) => {
  return number > 5;
});
console.log("Result:", result);
