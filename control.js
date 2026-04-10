
let studentScore = 70;

// Grade Category
if (studentScore >= 90) {
    console.log("Grade: A");
} 
else if (studentScore >= 80) {
    console.log("Grade: B");
} 
else if (studentScore >= 70) {
    console.log("Grade: C");
} 
else {
    console.log("Grade: D");
}

// Ternary operator
let result = studentScore >= 50 ? "Pass" : "Fail";
console.log("Result:", result);