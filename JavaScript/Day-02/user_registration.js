// User Information

const firstName = "JaydeepKumar";
const LastName = "Solanki";

let age = 25;

const email = "jdashiyer@gmail.com";

let isRegistered = true;

let selectedCourse = null;

const skills = [
    "PHP",
    "Laravel",
    "JavaScript",
    "React"
];

const user = {
    name : firstName +" "+ LastName,
    age: age,
    email: email,
    isRegistered: isRegistered,
    skills: skills
}

// Display User Information

console.log("USER REGISTRATION DETAILS");

console.log(`Name: ${user.name}`);
console.log(`Age: ${user.age}`);
console.log(`Email: ${user.email}`);
console.log(`Registered: ${user.isRegistered}`);

console.log("Skills:");
console.log(user.skills);

console.log(`Selected Course: ${user.skills[3]}`);