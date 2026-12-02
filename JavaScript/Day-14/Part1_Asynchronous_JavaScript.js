/**
 * Day 14: Asynchronous JavaScript – Callbacks, Promises & async/await
 * 1. What is asynchronous JavaScript?
    First, understand two important terms.
    Synchronous JavaScript
    JavaScript executes code one line at a time, from top to bottom.
 */

// Example:
console.log("Step 1");
console.log("Step 2");
console.log("Step 3");
// Each statement executes before the next one.

/**
 * Asynchronous JavaScript
    Sometimes, we need to perform operations that take time, such as:
    - Fetching data from an API.
    - Reading files.
    - Communicating with a database.
    - Sending emails.
    - Waiting for a timer.
    We don't want JavaScript to stop everything while waiting for these operations.
 */
// Example:

console.log("Start");

setTimeout(() => {
  console.log("Processing...");
}, 2000);

console.log("End");
/**
* Output
    Start
    End
    Processing...

    Why?
    setTimeout() schedules a callback to execute after approximately 2 seconds. JavaScript continues executing the remaining synchronous code in the meantime.

    Gujarati explanation:

    આપણે કોઈ operation પૂર્ણ થવાની રાહ જોતા આખો program અટકાવવો નથી. એટલે JavaScript asynchronous operations દ્વારા બીજા code ને execute કરતું રહે છે.
 */