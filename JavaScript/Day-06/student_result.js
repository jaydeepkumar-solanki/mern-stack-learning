// Calculate Total Of Subjects
function calculateTotal(math, science, english) {
  let total = math + science + english;

  return total;
}

// Calculate Percentage
function calculatePercentage(total) {
  let percentage = total / 3;

  return percentage.toFixed(2);
}

// Calculate Grade
function calculateGrade(percentage) {
  if (percentage >= 80) {
    return "A";
  } else if (percentage >= 60) {
    return "B";
  } else if (percentage >= 35) {
    return "C";
  } else {
    return "Fail!";
  }
}

// Display Result
function displayResult(name, total, percentage, grade) {
  console.log(`Student Name: ${name}`);
  console.log(`Total: ${total}`);
  console.log(`Percentage: ${percentage}`);
  console.log(`Grade: ${grade}`);
}

// Student Information
let studentName = "JaydeepKumar";

// Subject marks
let math = 90;
let science = 80;
let english = 90;

// Function calls
let total = calculateTotal(math, science, english);

let percentage = calculatePercentage(total);

let grade = calculateGrade(percentage);

// Display Result
displayResult(studentName, total, percentage, grade);
