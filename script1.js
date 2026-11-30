
let studentName = "Dipul Tewatia";

let subject1 = 85;
let subject2 = 90;
let subject3 = 80;

// Calculate total marks and percentage
let totalMarks = subject1 + subject2 + subject3;

let percentage = (totalMarks / 300) * 100;

// Display student name
console.log("Student Name: " + studentName);

// Display total marks
console.log("Total Marks: " + totalMarks);

// Display percentage
console.log("Percentage: " + percentage + "%");

// Calculate grade
let grade;

if (percentage >= 75) {
    grade = "A";
}
else if (percentage >= 60) {
    grade = "B";
}
else if (percentage >= 40) {
    grade = "C";
}
else {
    grade = "Fail";
}

console.log("Grade: " + grade);

// Check scholarship eligibility
if (percentage > 80 && subject1 > 60 && subject2 > 60 && subject3 > 60) {
    console.log("Eligible for scholarship");
}
else {
    console.log("Not eligible for scholarship");
}

// Print even numbers from 1 to 20
let sum = 0;
let evenNumbers = "";

console.log("Even Numbers from 1 to 20:");

for (let i = 1; i <= 20; i++) {

    if (i % 2 == 0) {
        console.log(i);

        evenNumbers += i + " ";
        sum = sum + i;
    }
}

console.log("Sum of even numbers: " + sum);

// Display results on HTML page
document.getElementById("name").innerHTML = studentName;
document.getElementById("total").innerHTML = totalMarks;
document.getElementById("percentage").innerHTML = percentage.toFixed(2);
document.getElementById("grade").innerHTML = grade;

document.getElementById("scholarship").innerHTML =
    (percentage > 80 && subject1 > 60 && subject2 > 60 && subject3 > 60)
    ? "Eligible for Scholarship"
    : "Not Eligible for Scholarship";

document.getElementById("evenNumbers").innerHTML = evenNumbers;
document.getElementById("sum").innerHTML = "Sum = " + sum;
