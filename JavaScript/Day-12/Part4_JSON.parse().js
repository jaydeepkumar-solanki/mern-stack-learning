/**
 * 4. JSON.parse()
    Now imagine your backend sends JSON data to your frontend.
    You receive a JSON string, but you want to work with it as a JavaScript object.
    That's where JSON.parse() comes in.
 */
// Syntax:
// JSON.parse(jsonString)

// Example:
const jsonData = '{"name":"Jaydeep","role":"MERN Developer"}';

const user = JSON.parse(jsonData);
console.log(user);
console.log(user.name);
console.log(typeof user);
/**
 * Behind the scenes:
1. JavaScript receives a JSON string.
2. JSON.parse() checks whether the JSON syntax is valid.
3. It converts the JSON string into JavaScript values.
4. You can access properties using normal object syntax.
Gujarati: JSON string ને પાછા JavaScript object માં convert કરવાની પ્રક્રિયાને deserialization કહેવામાં આવે છે.
 */

// Remember:
// - JSON.stringify() → Object to String
// - JSON.parse() → String to Object