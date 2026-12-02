/**
 * 8. How does the JavaScript Event Loop work?
    This is an important interview question.
    JavaScript uses the call stack, browser/Node.js runtime APIs, task queues, and event loop to coordinate asynchronous execution.
 */
console.log("1");

setTimeout(() => {
  console.log("2");
}, 0);

Promise.resolve().then(() => {
  console.log("3");
});

console.log("4");

/**
Remember: synchronous code first, then Promise microtasks, then timer tasks.
Promise callbacks (microtasks) execute before timer callbacks (tasks), after synchronous code completes.

The execution order:
1. Synchronous code executes first.
2. Promise .then() goes into the microtask queue.
3. setTimeout() callback goes into the task queue.
4. After synchronous execution, microtasks execute first.
5. Then the timer callback executes.
*/
