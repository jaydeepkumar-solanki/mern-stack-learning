/**
 * 7. Callback Functions
 * A callback is a function passed as an argument to another function.
 * Let's understand it step by step.
 * Example
 */

function greetUser(name) {
  console.log("Hello", name);
}

function processUser(callback) {
  let userName = "JaydeepKumar!";
  callback(userName);
}

processUser(greetUser);
/**
 * What happened?
    1. greetUser is created.
    2. processUser receives greetUser as an argument.
    3. processUser executes callback(username).
    4. greetUser receives "Jaydeep".
    5. The greeting is printed.

    Notice:
    processUser(greetUser);
    We passed the function without parentheses.
    If you write:
    processUser(greetUser());
    You're calling the function immediately instead of passing the function itself.
 */

// Real JavaScript example: setTimeout
console.log("start");
setTimeout(() => {
  console.log("Processing...");
}, 2000);
console.log("end");
/**
 * Output:
 * Start
 * End
 * Processing...
 * 
 * Why?
 * JavaScript doesn't wait for two seconds before continuing to the next line. The timer callback executes later.
 * This is your first introduction to asynchronous JavaScript, which we'll explore in more detail later.
 */