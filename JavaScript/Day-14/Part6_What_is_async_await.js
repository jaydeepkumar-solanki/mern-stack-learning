/**
 * 6. What is async/await?
    This is one of the most important topics for MERN developers.
    async/await provides a cleaner way to work with Promises.
    Instead of writing multiple .then() methods, we can write asynchronous code that looks similar to synchronous code.
 */
// Without async/await
function getUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: 1,
        name: "Jaydeep",
      });
    }, 2000);
  });
}

getUser().then((user) => {
  console.log(user);
});

// With async/await
function getUsers() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: 1,
        name: "jaydeep",
      });
    }, 2000);
  });
}

async function displayUsers() {
  const user = await getUsers();
  console.log("User:", user);
}

displayUsers();

/**
 * Let's understand the keywords:
async
- Declares an asynchronous function.
- An async function always returns a Promise.

await
- Waits for a Promise to settle.
- Returns its fulfilled value.
- Can be used inside an async function (with some modern JavaScript exceptions, such as top-level await in modules).

Gujarati explanation:
await નો અર્થ એ નથી કે આખું JavaScript બંધ થઈ જાય છે. તે માત્ર current async function ને Promise settle થાય ત્યાં સુધી pause કરે છે. JavaScript બીજા કામો કરતું રહે છે.
 */

/**
   Important: Error handling with try/catch
   Professional developers must handle errors.
 */
async function getUserData() {
  try {
    const user = await getUser();

    console.log("User:", user);
  } catch (error) {
    console.log("Error:", error);
  }
}

getUserData();
