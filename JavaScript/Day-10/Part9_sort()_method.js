/**
 * 11. sort() – Sort array elements
 * sort() sorts the elements of an array.
 */
// Sort strings

const users = ["Jaydeep", "Prashant", "Vijay", "Amit"];

users.sort();

console.log("Sorted Users:", users);

/**
Sort Numbers
Sort numbers (ascending)
Be careful! By default, JavaScript sorts values as strings.
 */
const numbers = [100, 5, 25, 10];

numbers.sort((a, b) => {
  return a - b;
});

console.log("Ascending Order:", numbers);

/**
 * Sort numbers (descending)
 */
numbers.sort((a, b) => {
  return b - a;
});

console.log("Descending Order:", numbers);

/**
 * Behind the scenes:
    a - b → ascending.
    b - a → descending.
    Important: sort() modifies the original array. If you need to preserve it, use:
 */
const sortedNumbers = [...numbers].sort((a, b) => a - b);
console.log("Sorted numbers", sortedNumbers);
