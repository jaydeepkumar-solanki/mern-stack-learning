/*
Assignment 2 – Promise-based user authentication
Create a Promise called loginUser().

Requirements:
- Accept email and password.
- If both are valid, resolve with "Login successful".
- Otherwise, reject with "Invalid credentials".
- Handle the result using .then() and .catch().
*/

function loginUser(email, password) {
  return new Promise((resolve, reject) => {
    if (email === "jd@yopmail.com" && password === "12345678") {
      resolve("Login successful");
    } else {
      reject(new Error("Invalid credentials"));
    }
  });
}
const user = {
  email: "jd@yopmail.com",
  password: "12345678",
};
loginUser(user.email, user.password)
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });
