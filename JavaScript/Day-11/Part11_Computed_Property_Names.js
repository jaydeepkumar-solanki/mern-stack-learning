/**
 * Part 6 – Computed Property Names
 * 13. What are computed property names?
 * Sometimes you don't know the property name until runtime.
 */
const key = "city";
const user = {
  name: "jaydeep",
  [key]: "Ahmedabad",
};
console.log(user);
/**
 * Why did we use square brackets? [key]: "Ahmedabad"
 * Because JavaScript evaluates the value of key and uses it as the property name.
 * Without square brackets:
    const user = {
        key: "Ahmedabad"
    }
    The property would literally be named key.
 */
