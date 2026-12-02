/**
Assignment 1 – setTimeout and callbacks
Create a function called processOrder().

Requirements:
1. Accept an order ID.
2. Display "Order processing started".
3. Use setTimeout() with a 3-second delay.
4. After 3 seconds, display "Order completed".
5. Use a callback to display the final order details.
 */

function processOrder(orderId, callback) {
  console.log("Order Processing Started..");

  setTimeout(() => {
    console.log("Order Completed!");
    callback(orderId);
  }, 3000);
}

function getOrder(orderId) {
  const order = {
    id: orderId,
    name: "Pizza",
    status: "Completed",
  };

  console.log("Order Details:", order);
}

processOrder(102, getOrder);
