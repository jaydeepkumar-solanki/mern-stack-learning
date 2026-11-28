/**
 * Assignment 3 – User Profile
    Create a user object with:
    - Personal information
    - Contact information
    - Address
    - Skills (array)
    Tasks:
    - Access the user's second skill.
    - Update the user's city.
    - Add a new skill.
    - Use object destructuring.
    - Use spread to create an updated profile.
    - Write a method that displays the user's name and city using this.
 */
const user = {
  name: "Jaydeep",
  age: 25,
  email: "jd@yopmail.com",
  phone: "+91 9714651472",
  address: {
    city: "Anand",
    state: "Gujarat",
    country: "India",
  },
  skills: ["PHP", "Laravel", "React JS", "MongoDB", "Node JS", "Express JS"],
};

// Access the user's second skill.
console.log("Second Skill:", user.skills?.[1]);

// Update the user's city.
console.log("Updated City:", (user.address.city = "vadodara"));

// Add a new skill.
console.log("Added New Skill:", (user.skills[6] = "AWS"));

// Use object destructuring.
const { email, phone } = user;
console.log(`Email: ${user.email} & phone: ${user.phone}`);

// Use spread to create an updated profile.
const updatedProfile = {
  ...user,
};
console.log("Updated Profile:", updatedProfile);

// Write a method that displays the employee's name and city using this.
const employee = {
  name: "Prashant",
  city: "Vadodara",
  introduce: function () {
    console.log("User Name:", this.name);
    console.log("City:", this.city);
  },
};
employee.introduce();
