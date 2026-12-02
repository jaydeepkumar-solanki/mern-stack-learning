/**
 * 3. What is a Callback Function?
 * A callback is a function passed as an argument to another function.
 */

// Example:
function processUser(name, callback) {
  console.log("Processing User:", name);
  console.log(typeof callback);
  callback();
}

function welcomeMessage() {
  console.log("Welcome to our application!");
}

// processUser("Jaydeep!", welcomeMessage);

/**
 * Let's understand:
  - processUser() accepts two arguments.
  - First argument: name.
  - Second argument: callback.
  - welcomeMessage is passed as a callback function.
  - callback() executes that function.
  Gujarati: એક function ને બીજા function માં argument તરીકે pass કરીએ તેને callback function કહેવાય.
 */

/**
 * Practical example: Callback with setTimeout
 */
function fetchUser(callback) {
  console.log("Fetching user data...");

  setTimeout(() => {
    const user = {
      id: 1,
      name: "Jaydeep",
      role: "MERN Developer",
    };

    callback(user);
  }, 2000);
}

function displayUser(user) {
  console.log("User Name:", user.name);
  console.log("User Role:", user.role);
}

fetchUser(displayUser);
/**
 * Here, we simulate an API request using setTimeout().
   After approximately 2 seconds, the user object is passed to displayUser().
 */
