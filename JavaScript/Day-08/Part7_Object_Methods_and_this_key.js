/**
 * Part 7: Object Methods and this Keyword
 * An object can also contain functions.
 * When a function is inside an object, we commonly call it a method.
 */
const user = {
  name: "Jaydeep",

  greet: function () {
    console.log("Hello, Welcome!");
  },
};

user.greet();

// Understanding this keyword
const employee = {
  name: "Prashant",
  age: 26,

  introduce: function () {
    console.log(`My Name is ${this.name}`);
    console.log(`My Age is ${this.age}`);

    /**
     * What does this mean here?
     * In this method call, this refers to the object before the dot: employee.
     * Therefore:this.name
     * means:user.name
     * Important: this depends on how a function is called. Arrow functions do not create their own this, so avoid using an arrow function as an object method when you expect this to refer to that object.
     */
  },
};

employee.introduce();
