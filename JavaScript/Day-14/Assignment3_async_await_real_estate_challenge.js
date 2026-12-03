/**
Assignment 3 – async/await real estate challenge
Create a function called getProperties().

Requirements:
1. Return a Promise containing an array of three properties.
2. Each property should have:
   - id
   - title
   - price
   - city
3. Use async/await to retrieve the properties.
4. Display all properties using forEach().
5. Handle errors using try/catch.
 */

function getProperties() {
  return new Promise((resolve, reject) => {
    const properties = [
      { id: 1, title: "1BHK", price: 300000, city: "Anand" },
      { id: 2, title: "2BHK", price: 600000, city: "Vadodara" },
      { id: 3, title: "3BHK", price: 800000, city: "Ahmedabad" },
    ];
    resolve(properties);
  });
}

async function displayProperties() {
  const properties = await getProperties();
  console.log(properties);
}
displayProperties();
