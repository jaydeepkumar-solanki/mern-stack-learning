// switch statement
// The switch statement is useful when you want to compare one value against multiple possible values.

// Example: Days of the week.

let day = new Date().getDay();

console.log(day);

switch(day){
    case 1: console.log("Monday");
    break;

    case 2: console.log("Tuesday");
    break;

    case 3: console.log("Wednesday");
    break;

    case 4: console.log("Thursday");
    break;

    case 5: console.log("Friday");
    break;

    case 6: console.log("Saturday");
    break;

    case 7: console.log("Sunday");
    break;

    default: console.log("Invalid Day");
}

// Ternary Operator
// The ternary operator is a shorter way to write simple if-else conditions.

let age = 25;
let result = age >= 18 ? "Adult" : "Minor";

console.log(result);