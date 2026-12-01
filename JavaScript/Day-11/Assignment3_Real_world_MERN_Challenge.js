/**
 * Assignment 3 – Real-world MERN Challenge
 * Imagine you're developing a real estate marketplace.
 */
const property = {
  id: 101,
  title: "Luxury 3 BHK Apartment",
  price: 7500000,
  location: {
    city: "Ahmedabad",
    area: "Satellite",
  },
  specifications: {
    bedrooms: 3,
    bathrooms: 3,
    parking: true,
  },
  owner: {
    name: "Rahul Patel",
    contact: "9876543210",
  },
};
/**
 * Requirements:
1. Extract title and price.
2. Extract city and area.
3. Extract bedrooms and bathrooms.
4. Safely access owner.email using optional chaining.
5. Create a copied property with price updated to ₹8,000,000.
6. Add a new property called furnishing with value "Fully Furnished".
7. Create a function that accepts a property and returns only its title, price, and city.
 */

// 1. Extract title and price.
const { title, price } = property;
console.log(`Title: ${title}, Price: ₹${price}`);

// 2. Extract city and area.
const {
  location: { city, area },
} = property;
console.log(`City: ${city} & Area:${area}`);

// 3. Extract bedrooms and bathrooms.
const {
  specifications: { bedrooms, bathrooms },
} = property;
console.log(`Bedrooms: ${bedrooms} & Bathrooms: ${bathrooms}`);

// 4. Safely access owner.email using optional chaining.
console.log(property.owner?.email ?? "Email not available");

// 5. Create a copied property with price updated to ₹8,000,000.
const updatedProperty = {
  ...property,
  price: 8000000,
};
console.log("Updated Property:", updatedProperty);

// 6. Add a new property called furnishing with value "Fully Furnished".
const furnishingProperty = {
  ...property,
  furnishing: "Fully Furnished",
};
console.log("Furnishing Property:", furnishingProperty);

// 7. Create a function that accepts a property and returns only its title, price, and city.
const getPropertySummary = (property) => {
  const {
    title,
    price,
    location: { city },
  } = property;
  return {
    title,
    price,
    city,
  };
};
const newProperty = getPropertySummary(property);
console.log("Get Property Summary:", newProperty); // property summary
