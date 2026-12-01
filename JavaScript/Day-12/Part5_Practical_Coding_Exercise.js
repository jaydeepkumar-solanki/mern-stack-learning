/**
 * 7. Practical Coding Exercise
 * Let's create a small real estate data application.
 * Task: Property Data Management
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
  },
  available: true,
};
/**
 * Complete these tasks:
1. Convert the property object into a JSON string.
2. Print the type of the converted data.
3. Convert the JSON string back into a JavaScript object.
4. Print the property title.
5. Print the city name.
6. Check whether the converted data is an object.
7. Create a new JSON string with pretty formatting using JSON.stringify()
 */

// 1. Convert the property object into a JSON string.
const propertyJsonData = JSON.stringify(property);
console.log("Property JSON Data:", propertyJsonData);

// 2. Print the type of the converted data.
console.log("Type Of Converted Data:", typeof propertyJsonData);

// 3. Convert the JSON string back into a JavaScript object.
const propertyObject = JSON.parse(propertyJsonData);
console.log("Property Object:", propertyObject);

// 4. Print the property title.
const { title } = property;
console.log("Property Title:", title);

// 5. Print the city name.
const {
  location: { city },
} = property;
console.log("city:", city);

// 6. Check whether the converted data is an object.
console.log(typeof propertyObject);

// 7. Create a new JSON string with pretty formatting using JSON.stringify()
const newJsonString = JSON.stringify(property, title, 2);
console.log("new Json String:", newJsonString);
