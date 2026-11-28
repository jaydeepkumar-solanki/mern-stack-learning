/**
 * 1. What is a Function?
 * A function is a reusable block of code designed to perform a particular task.
 * Imagine you're building a cafe ordering system.
 * Whenever a customer places an order, you need to:
    Calculate the total price.
    Apply a discount.
    Calculate GST.
    Generate the final bill.
 * Instead of writing the same code repeatedly, you can create functions.
 */
// Without functions
let price1 = 100;
let quantity1 = 2;

let total1 = price1 * quantity1;

console.log(total1);

let price2 = 200;
let quantity2 = 3;

let total2 = price2 * quantity2;

console.log(total2);

// With functions
function calculateTotal(price, quantity) {
  let total = price * quantity;
  return total;
}
console.log(calculateTotal(100, 2));
console.log(calculateTotal(400, 3));

/**
 * Behind the scenes:
   When JavaScript encounters:
   calculateTotal(100, 2);
   It:
    1. Finds the function.
    2. Passes 100 into price.
    3. Passes 2 into quantity.
    4. Executes the function body.
    5. Calculates 100 * 2.
    6. Returns 200 to the calling code.
    Gujarati explanation: Function એટલે એકવાર logic લખો અને જરૂર પડે ત્યારે ગમે એટલી વાર ઉપયોગ કરો.
 */
