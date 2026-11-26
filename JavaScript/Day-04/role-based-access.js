/* 
Practical project – Login & Role-Based Access
Real-world developer practice
Now let's combine what we learned.

Imagine we are developing an admin dashboard.

We have three types of users:
- Admin
- Manager
- Customer
Each user has different permissions. 
*/

const user = {
  fullname: "JaydeepKumar Solanki",
  email: "jd@yopmail.com",
  isLoggedIn: true,
  role: "Admin",
};

if (user.isLoggedIn) {
  console.log(`Welcome ${user.fullname}`);

  switch (user.role) {
    case "Admin":
      console.log("Access: Admin Dashboard");
      console.log("Permission: Full Access");
      break;

    case "Manager":
      console.log("Access: Manager Dashboard");
      console.log("Permission: Manage Orders");
      break;

    case "Customer":
      console.log("Access: Customer Dashboard");
      console.log("Permission: View Products");
      break;

    default:
      console.log("Invalid User Role!");
  }
} else {
  console.log("Please Login First!");
}
