
let subjects = ["Math", "English", "Physics", "Chemistry", "Biolgy"];

// Add to end
subjects.push("Computer");

// Add to beginning
subjects.unshift("Technical drawing");

// Remove from end
subjects.pop();

console.log("First Subject:", subjects[0]);
console.log("Last Subject:", subjects[subjects.length - 1]);
console.log("Total Subjects:", subjects.length);