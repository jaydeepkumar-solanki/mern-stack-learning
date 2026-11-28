/**
 * 4. Arrow Functions (ES6)
 * Arrow functions are widely used in modern JavaScript and React.
 */

// Traditional function
function add(a, b) {
  return a + b;
}

// Arrow function
const addition = (a, b) => {
  return a + b;
};
console.log(addition(10, 10));

/**
 * Shorter syntax
 * If your function has only one return expression:
 */
const addNum = (a, b) => a + b;
console.log(addNum(20, 30));

/**
 *  Arrow function vs regular function
 
    1.Regular Function	                1.Arrow Function
    Uses function keyword	            Uses =>
    Has its own this	                Inherits this lexically
    Can be used as constructors	        Cannot be used with new
    Supports arguments object	        Does not have its own arguments
 */

/**
 * Important for React:
 * You'll frequently see:
 */
// This is an arrow function used as an event handler.
const handleClick = () => {
  console.log("Button Clicked");
};
console.log(handleClick());

