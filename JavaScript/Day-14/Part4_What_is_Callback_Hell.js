/**
 * 4. What is Callback Hell?
 * When multiple asynchronous operations depend on each other, callbacks can become deeply nested.
 */

// Example:
getUser((user) => {
  getOrders(user.id, (orders) => {
    getProducts(orders[0].productId, (product) => {
      console.log(product);
    });
  });
});
/**
 * This structure becomes difficult to read, debug, and maintain.
 * Callback Hell is also known as the Pyramid of Doom.
 * This is one reason JavaScript introduced Promises.
 */
