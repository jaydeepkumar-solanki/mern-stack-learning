/**
 * Assignment 3 – Real-world MERN Challenge
 * Imagine you're building a real estate marketplace.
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
    title: "3 BHK Flat",
    city: "Ahmedabad",
    price: 7500000,
    status: "available",
  },
  {
    id: 3,
    title: "Luxury Villa",
    city: "Vadodara",
    price: 12000000,
    status: "available",
  },
  { id: 4, title: "1 BHK Flat", city: "Anand", price: 2500000, status: "sold" },
  {
    id: 5,
    title: "Premium Apartment",
    city: "Ahmedabad",
    price: 8500000,
    status: "available",
  },
];
/**
 * Challenge requirements:
1. Find all available properties.
2. Find Ahmedabad properties only.
3. Find properties under ₹80 lakh.
4. Use method chaining to combine all three conditions.
5. Return only title, city, and price.
6. Calculate the total price of all available properties using reduce().
 */

// 1. Find all available properties.
const availableProperties = properties.filter((property) => {
  return property.status === "available";
});
console.log("Available Properties:", availableProperties);

// 2. Find Ahmedabad properties only.
const ahmedabadProperties = properties.filter((property) => {
  return property.city === "Ahmedabad";
});
console.log("Ahmedabad City Properties:", ahmedabadProperties);

// 3. Find properties under ₹80 lakh.
const under80Lakh = properties.filter((property) => {
  return property.price < 8000000;
});
console.log("Properties Under 80 Lakh:", under80Lakh);

// 4. Use method chaining to combine all three conditions.
const result = properties
  .filter((property) => property.status === "available")
  .filter((property) => property.city === "Ahmedabad")
  .filter((property) => property.price < 8000000)
  .map((property) => {
    const { title, city, price } = property;
    return {
      title,
      city,
      price,
    };
  });

console.log("Result", result);

// 5. Return only title, city, and price.
const selectedInfo = properties.map((property) => {
  const { title, city, price } = property;
  return {
    title,
    city,
    price,
  };
});
console.log("Properties With Title, City, and Price:", selectedInfo);

// 6. Calculate the total price of all available properties using reduce().
const totalAvailable = availableProperties.reduce((total, property) => {
  return total + property.price;
}, 0);
console.log("Total Of Available Properties:", totalAvailable);
