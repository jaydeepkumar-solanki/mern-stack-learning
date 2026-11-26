let count = 10;

count ++;

console.log(count);

count --;

console.log(count);

// Post-increment:
let a = 10;
console.log(a++);
console.log(a); // First, it returns the old value, then increments.

// Pre-increment:
let b = 20;
console.log(++b);
console.log(b); // First, it increments, then returns the updated value

// String Operators
// In JavaScript, the + operator can also concatenate strings (join strings together).

let firstName = "JaydeepKumar";
let lastName = "Solanki";
let age = 25;

let fullName = firstName +" "+ lastName;

console.log(fullName);

console.log(`My Name is ${fullName} and I am ${age} years old.`); // Template literals use backticks (`), not normal quotation marks.

// Operator Precedence
// Operator precedence determines which operation JavaScript executes first.

let num = 10 * 5 + 10;

console.log(num);
