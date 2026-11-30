/**
 * 9. some() – Check at least one condition
 * Returns true if at least one element satisfies the condition.
 */
const numbers = [10, 20, 30, 40];

const result = numbers.some((number) => {
  return number > 35;
});
console.log("Result:",result);