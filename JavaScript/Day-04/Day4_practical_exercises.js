// Exercise 1 – Even or Odd
// Create a variable number. Check whether it is even or odd using if-else.

let num = 30;

if(num % 2 == 0){
    console.log(`The number ${num} is Even.`);
}else{
    console.log(`The number ${num} is Odd.`);
}

// Exercise 2 – Positive, Negative or Zero
// Check whether a given number is positive, negative or zero.

if(num > 0){
    console.log("The number is positive");
}else if(num < 0){
    console.log("The number is negative");
}else{
    console.log("The number is zero");
}

// Exercise 3 – Calculator
// Create two numbers and an operator (+, -, *, /). Use switch to perform the calculation.

let num1 = 10;
let num2 = 10;

const operator = {
    addition: "+",
    substraction: "-",
    multiplication: "*",
    division: "/"
};

switch(operator.addition){
    case operator.addition :
    console.log(`The Addition is: ${num1 + num2}`);
    break;

    case operator.substraction :
    console.log(`The Substraction is: ${num1 - num2}`);
    break;

    case operator.multiplication :
    console.log(`The Multiplication is: ${num1 * num2}`);
    break;

    case operator.division :
    console.log(`The Division is: ${num1 / num2}`);
    break;

    default:
    console.log("Invalid Operator!");
}