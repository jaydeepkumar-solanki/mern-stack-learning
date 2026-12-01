/**
 * 3. JSON.stringify()
 * What does it do?
 * It converts a JavaScript object into a JSON string.
 */

// Syntax:
// JSON.stringify(value);

// Example:
const user = {
  name: "Jaydeep!",
  role: "MERN Developer",
  experience: 2.7,
};

const jsonData = JSON.stringify(user);
console.log("JSON Data:", jsonData);
console.log(typeof jsonData);
/**
 * Behind the scenes:
1. JavaScript receives the object.
2. JSON.stringify() reads its serializable properties.
3. It converts the data into JSON-formatted text.
4. It returns a string.
Gujarati: Object ને string format માં convert કરવાની પ્રક્રિયાને serialization કહેવામાં આવે છે.

Where is it used in MERN?
- Sending data to backend APIs.
- Storing structured data as text.
- Transferring information between applications.
 */
