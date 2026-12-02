/**
 * 5. What is a Promise?
 * A Promise is an object representing the eventual completion or failure of an asynchronous operation.
 * A Promise has three states:
    1. Pending - The operation has not completed yet.
    2. Fulfilled - The operation completed successfully.
    3. Rejected - The operation failed.
 */

// Creating your first Promise
const myPromise = new Promise((resolve, reject) => {
  const isSuccess = true;

  if (isSuccess) {
    resolve("Operation completed successfully!");
  } else {
    reject("Something went wrong!");
  }
});
/**
 * Understand these two functions:
    resolve() – marks the Promise as fulfilled.
    reject() – marks the Promise as rejected.
 */

// Handling a Promise
// We use .then() and .catch().
myPromise
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });

// Practical example: Simulating API data
function getUser() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = {
        id: 1,
        name: "Jaydeep",
        email: "jd@yopmail.com",
      };
      resolve(user);
    }, 2000);
  });
}

getUser()
  .then((user) => {
    console.log("User:", user);
  })
  .catch((error) => {
    console.log("Error:", error);
  });
