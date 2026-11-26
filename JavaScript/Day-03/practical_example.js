// Practical project example – User registration validation

let userName = "JaydeepKumar";
let age = 25;
let email = "jd@yopmail.com";
let password = "12345678";

let isAdult = age >= 18;
let hasValidName = userName !== "";
let hasValidEmail = email.includes('@');
let hasValidPassword = password.length >= 8;

let isValidUser = isAdult && hasValidName && hasValidEmail && hasValidPassword;

if(isValidUser){
    console.log("Registration Successfull.");
}
else{
    console.log("Please Enter valid details.");
}