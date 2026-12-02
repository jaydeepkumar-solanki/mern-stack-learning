/**
 * Today's learning objectives
- Understand map(), filter(), and reduce() deeply.
- Learn find(), findIndex(), some(), and every().
- Understand method chaining.
- Work with real-world e-commerce and real estate data.
- Build logic used in MERN applications.
 */
/**
 * 2. map() – Transform Every Element
    What does it do?

    map() creates a new array by transforming every element of an existing array.

    Gujarati: map() દરેક element પર operation કરે છે અને નવી array return કરે છે.
 */
const properties = [
  {
    id: 1,
    title: "2 BHK Flat",
    price: 4500000,
    status: true,
    city: "vadodara",
  },
  {
    id: 2,
    title: "3 BHK Flat",
    price: 7500000,
    status: true,
    city: "vadodara",
  },
  {
    id: 3,
    title: "Luxury Villa",
    price: 12000000,
    status: true,
    city: "vadodara",
  },
];

const propertyTitles = properties.map((property) => {
  return property.title;
});

console.log(propertyTitles);

/**
 * 3. filter() – Filter Elements Based on Conditions
    What does it do?

    filter() returns a new array containing only those elements that satisfy a condition.

    Gujarati: Condition true હોય એવા elements જ નવી array માં આવશે.
    Example – Find properties under ₹80 lakh
 */
const affordableProperties = properties.filter((property) => {
  return property.price < 8000000;
});

console.log(affordableProperties);

/**
 * 4. reduce() – Calculate a Single Result
    This is one of the most important methods for real-world development.

    What does it do?

    reduce() processes all array elements and reduces them into one final value.

    Gujarati: આખી array માંથી એક final result બનાવે છે.
 */
const prices = [1000000, 2000000, 3000000, 4000000];

const totalPrice = prices.reduce((total, price) => {
  return total + price;
}, 0);

console.log(totalPrice);

/**
 * 5. Other Important Array Methods
    Let's understand four more methods.
    A. find()
    Returns the first element that satisfies the condition.
 */
const users = [
  { id: 1, name: "Rahul" },
  { id: 2, name: "Jay" },
  { id: 3, name: "Amit" },
];

const user = users.find((user) => user.id === 2);

console.log(user);

/**
 * B. findIndex()
    Returns the index of the first matching element.
 */
const numbers = [10, 20, 30, 40];

const index = numbers.findIndex((number) => number === 30);

console.log(index); // 2

/**
 * C. some()
    Checks whether at least one element satisfies a condition.
 */
const hasExpensiveProduct = prices.some((price) => price > 900);

console.log(hasExpensiveProduct); // true

/**
 * D. every()
    Checks whether all elements satisfy a condition.
 */
const marks = [70, 80, 90, 65];

const allPassed = marks.every((mark) => mark >= 35);

console.log(allPassed); // true

/**
 * 6. Method Chaining – The Most Important Concept Today
    Now let's combine everything.

    What is method chaining?

    Calling multiple methods one after another on the result returned by the previous method is called method chaining.

    Gujarati: એક method નું output બીજી method માં direct use કરવું.
 */
const result = properties
  .filter((property) => property.status)
  .filter((property) => property.price < 8000000)
  .map((property) => ({
    title: property.title,
    city: property.city,
    price: property.price,
  }));

console.log(result);
