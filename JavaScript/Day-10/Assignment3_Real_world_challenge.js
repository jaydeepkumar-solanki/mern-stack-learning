/**
 * Assignment 3 – Real-world challenge
 * You are developing a real estate application.
 */
const properties = [
  {
    id: 1,
    title: "2 BHK Flat",
    city: "Ahmedabad",
    price: 4500000,
    status: "available",
  },
  {
    id: 2,
    title: "3 BHK House",
    city: "Vadodara",
    price: 7500000,
    status: "sold",
  },
  {
    id: 3,
    title: "1 BHK Flat",
    city: "Ahmedabad",
    price: 2500000,
    status: "available",
  },
  {
    id: 4,
    title: "4 BHK Villa",
    city: "Surat",
    price: 12000000,
    status: "available",
  },
  {
    id: 5,
    title: "2 BHK Flat",
    city: "Vadodara",
    price: 3500000,
    status: "available",
  },
];
/**
 * Your requirements:
    - Get only available properties.
    - Get only Ahmedabad properties.
    - Find properties below ₹50 lakh.
    - Sort all properties by price (ascending).
    - Calculate the total price of available properties.
    - Create a method chain that returns the titles of available properties in Ahmedabad.
    Bonus: Complete the real-world challenge without using for or while loops.
 */

// Get only available properties.
const availableProperties = properties.filter(
  (item) => item.status === "available",
);
console.log("Available Properties:", availableProperties);

// Get only Ahmedabad properties.
const ahmedabadProperties = properties.filter(
  (item) => item.city === "Ahmedabad",
);
console.log("Ahmedabad Properties:", ahmedabadProperties);

// Find properties below ₹50 lakh.
const propertiesBelow50Lakh = properties.filter((item) => item.price < 5000000);
console.log("Properties Below 50 Lakh:", propertiesBelow50Lakh);

// Sort all properties by price (ascending).
const sortedProperties = [...properties].sort((a, b) => a.price - b.price);
console.log("Sorted Properties By Ascending:", sortedProperties);

// Calculate the total price of available properties.
const totalOfAvailableProperties = availableProperties.reduce(
  (accumulator, item) => {
    return accumulator + item.price;
  },
  0,
);
console.log("Total of Available Properties:", totalOfAvailableProperties);

// Create a method chain that returns the titles of available properties in Ahmedabad.
const availablePropertiesInAhmedabad = properties
  .filter((item) => item.city === "Ahmedabad" && item.status === "available")
  .map((item) => item.title);
console.log(
  "Available Properties In Ahmedabad:",
  availablePropertiesInAhmedabad,
);
