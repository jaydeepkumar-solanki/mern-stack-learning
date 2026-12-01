/**
 * Part 7 – Object Methods and this
 * 14. What is an object method?
 * When a function is stored as an object property, it is called a method.
 */
const user = {
  name: "Jaydeep!",

  greet: function () {
    console.log(`Hello ${this.name}`);
  },
  /**
   * What does this refer to?
   * Here, this refers to the object that invokes the method: user.
   * Gujarati explanation:
   * this નો અર્થ context પર આધાર રાખે છે. અહીં method ને જે object દ્વારા call કરવામાં આવે છે, તે object ને this refer કરે છે.
   * One important detail: this behaves differently in regular functions and arrow functions. We'll explore that deeply in a future lesson.
   */
};
user.greet();

/**
 * Modern JavaScript provides shorthand syntax:
 * greet() {
    console.log(`Hello, ${this.name}`);
   }
*/
