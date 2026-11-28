/**
 * Part 4 – reduce() – One of the most important methods
 * This method is slightly more challenging, so take your time.
 * Imagine a shopping cart:
 */
let prices = [100, 200, 300, 400];

// You want to calculate the total amount.
// Using a normal loop:

let totalAmount = 0;
for (i = 0; i < prices.length; i++) {
  totalAmount += prices[i];
}

console.log(totalAmount);

/**
 * Now let's use reduce():
 */

let total = prices.reduce((sum, price) => {
  return sum + price;
}, 0);
console.log(total);
/**
 * How does reduce() work internally?
 * The two important parameters are:
 * sum: Accumulator (stores the previous calculated value).
 * price: Current array element.
 * 0: Initial value of the accumulator.
 * Gujarati: reduce() દરેક element પર calculation કરે છે અને છેલ્લે એક single result આપે છે.
 */

/**
 * 4.1 Practical example – Shopping cart
 */

let cart = [
  { name: "Laptop", price: 50000 },
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 1500 },
];

let cartTotal = cart.reduce((sum,product)=>{
    return sum + product.price;
},0)

console.log(cartTotal);
// This is a real-world example of how shopping cart totals can be calculated.