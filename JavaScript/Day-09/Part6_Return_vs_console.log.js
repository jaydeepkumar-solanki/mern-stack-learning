/**
 * 6. Return vs console.log()
 * This is extremely important. Don't confuse these two.
 */

// Example 1: console.log()
function add(a, b) {
  console.log(a + b);
}
let result = add(10, 20);
console.log(result);

/**
 * Output:
 * 30
 * undefined
 * why?
 * Because the function prints the result but doesn't return anything
 */

// Example 2: return
function addition(a, b) {
  return a + b;
}
let resultAddition = addition(10, 20);
console.log(resultAddition);
/**
 * Remember:
    - console.log() displays information in the console.
    - return sends a value back to the code that called the function.
    - After return executes, the function stops executing.
    Gujarati: console.log() એટલે screen પર બતાવવું, જ્યારે return એટલે function માંથી value પાછી મોકલવી.
 */
