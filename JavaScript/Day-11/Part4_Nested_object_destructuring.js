/**
 * 4. Nested object destructuring
 * This is especially important for MERN development.
 * Consider this API response:
 */
const user = {
  id: 101,
  name: "Jaydeep",
  address: {
    city: "Ahmedabad",
    state: "Gujarat",
    country: "India",
  },
};
// Without destructuring:
console.log(user.address.city);
console.log(user.address.state);

// With nested destructuring:
const {
  name,
  address: { city, state },
} = user;
console.log(name);
console.log(city);
console.log(state);
