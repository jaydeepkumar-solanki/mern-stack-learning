// Exercise 1: Arithmetic calculator
// Create two variables and perform addition, subtraction, multiplication, division and modulus.

let a = 10;
let b = 20;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);

// Exercise 2: Even or odd checker
// Create a number variable and check whether it is even or odd using %.

let num = 10;

if(num % 2 == 0){
    console.log(`The number ${num} is even`);
}
else{
    console.log(`The number ${num} is odd`);
}

// Exercise 3: Comparison practice
// Compare 20 and '20' using ==, ===, != and !==. Predict the output first.

let num1 = 20;
let num2 = '20';

console.log(num1 == num2);
console.log(num1 === num2);
console.log(num1 != num2);
console.log(num1 !== num2);

// Exercise 4: Login validation
// Create isLoggedIn and isAdmin variables. Allow access only when both are true.

let isLoggedIn = true;
let isAdmin = true;

let isAccess = isLoggedIn && isAdmin;

if(isAccess){
    console.log("Admin Login Success!");
}
else{
    console.log("Admin Login Failed!");
}

// Exercise 5: Shopping cart
// Set cartTotal = 1000. Apply a discount of 100 using an assignment operator and print the final amount.

let cartTotal = 1000;

cartTotal += 100;

console.log(`The Cart Total is: ${cartTotal}`);