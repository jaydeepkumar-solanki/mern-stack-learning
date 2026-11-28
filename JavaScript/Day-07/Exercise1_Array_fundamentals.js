/**
 * Exercise 1 – Array fundamentals
 * Create an array of 5 favourite programming languages.
 * Requirements:
    Print the complete array.
    Print the first element.
    Print the last element.
    Print the array length.
    Update the second element.
    Add one new language at the end
 */

let languages = ["JavaScript","PHP","Python","Java","C++"];

// Print the complete array.
languages.forEach((language)=>{
    console.log(language);
})

// Print the first element.
console.log(languages[0]);

// Print the last element.
console.log(languages[4]);

// Print the array length.
console.log(languages.length);

// Update the second element.
languages[1] = "Laravel";

console.log(languages);

// Add one new language at the end.
languages.push(".NET");

console.log(languages);