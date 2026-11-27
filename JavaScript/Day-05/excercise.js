// Exercises – Solve Yourself

// 1. Print numbers from 1 to 100 using a for loop.

for (let i = 1; i <= 100; i++) {
  console.log(`Number: ${i}`);
}

// 2. Print all even numbers between 1 and 50.

let i = 2;

while (i < 50) {
  console.log(`Even Number: ${i}`);
  i += 2;
}

// 3. Calculate the sum of numbers from 1 to 100.

let sum = 0;

for (let j = 1; j <= 100; j++) {
  sum = sum + j;
}

console.log(`Sum: ${sum}`);

// 4. Print the multiplication table of any number.

let a = 5;

for (let b = 1; b <= 10; b++) {
  console.log(`${a} x ${b} = ${a * b}`);
}

// 5. Calculate the factorial of a number (e.g. 5! = 120).
// 5*4*3*2*1

let fact = 1;

for (let c = 1; c <= 5; c++) {
  fact = fact * c;
}

console.log(`Factorial: ${fact}`);

// 6. Reverse the numbers from 10 to 1 using a while loop.

let d = 10;

while (d >= 1) {
  console.log(d);
  d--;
}

// 7. Print numbers from 1 to 20 but skip multiples of 3 using continue.

for (let e = 1; e <= 20; e++) {
  if (e % 3 === 0) {
    continue;
  }
  console.log(`Num ${e}`);
}

// 8. Print a triangle pattern using nested loops.
const rows = 5;

for (let f = 1; f <= rows; f++) {
  let row = "";
  for (let k = 1; k <= f; k++) {
    row += "* ";
  }
  console.log(row);
}

// 9. Find how many even and odd numbers exist in an array.

let array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let oddCount = 0;
let evenCount = 0;

for (let l = 1; l <= array.length; l++) {
  if (l % 2 === 0) {
    evenCount++;
  } else {
    oddCount++;
  }
}

console.log(`Odd Number: ${oddCount}`);
console.log(`Even Number: ${evenCount}`);

// 10. Find the sum of all numbers in an array using a loop.

let sumOfArray = 0;

for (let m = 1; m <= array.length; m++) {
  sumOfArray = sumOfArray + m;
}

console.log(`The sum of array: ${sumOfArray}`);
