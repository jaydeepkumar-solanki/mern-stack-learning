/**
Assignment 3 – Real-world MERN Challenge
Advanced

Build a real estate property data conversion system.

Requirements:
1. Create an array of at least three properties.
2. Each property should contain nested location and specifications objects.
3. Convert the complete array into JSON.
4. Parse the JSON back into JavaScript.
5. Display properties costing less than ₹80 lakh.
6. Display only available properties.
7. Print each property's title and city.
Bonus: Use array methods and object destructuring from previous lessons.
 */
const properties = [
  {
    id: 101,
    title: "Luxury 3 BHK Apartment",
    price: 75000000,
    location: {
      city: "Ahmedabad",
      area: "Satellite",
    },
    specifications: {
      bedrooms: 3,
      bathrooms: 3,
      parking: true,
    },
    isAvailable: true,
  },
  {
    id: 102,
    title: "Luxury 2 BHK Apartment",
    price: 500000,
    location: {
      city: "Vadodara",
      area: "Satellite",
    },
    specifications: {
      bedrooms: 2,
      bathrooms: 2,
      parking: true,
    },
    isAvailable: false,
  },
  {
    id: 103,
    title: "Luxury 1 BHK Apartment",
    price: 300000,
    location: {
      city: "Anand",
      area: "Satellite",
    },
    specifications: {
      bedrooms: 1,
      bathrooms: 2,
      parking: true,
    },
    isAvailable: false,
  },
];

// Convert the complete array into JSON.
const propertyJSON = JSON.stringify(properties);
console.log("JSON Data Of Property:", propertyJSON);
console.log(typeof propertyJSON);

// Parse the JSON back into JavaScript.
const propertyObject = JSON.parse(propertyJSON);
console.log("Object Data Of Property:", propertyObject);
console.log(typeof propertyObject);
console.log(Array.isArray(propertyObject)); // true

// Display properties costing less than ₹80 lakh.
const affordableProperties = propertyObject.filter((property) => {
  return property.price < 8000000;
});
console.log("Properties Less than 80 Lakh:", affordableProperties);

// Display only available properties.
const availableProperties = propertyObject.filter((property) => {
  return property.isAvailable;
});
console.log("Available Properties:", availableProperties);

// Print each property's title and city.
const propertiesTitleAndCity = propertyObject.map((property) => {
  const {
    title,
    location: { city },
  } = property;
  return {
    title,
    city,
  };
});
console.log("Title and City Of Properties:", propertiesTitleAndCity);
