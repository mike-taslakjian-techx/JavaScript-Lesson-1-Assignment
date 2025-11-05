// Declaring initial variables

const firstName = "Mike";
const lastName = "Taslakjian";
const birthYear = 2002;
let currentYear = 2025;
let isStudent = true;
const hobbies = ["Watching movies, playing video games, hiking"];
const contact = {
    email: "taslakjianmike@gmail.com",
    phone: "+374 41 387 179",
    city: "Yerevan"
};

//Logging sentences

console.log(`Hi, my name is ${firstName} ${lastName}. I live in ${contact.city}.`);
console.log(`I am ${currentYear - birthYear} years old and currently ${isStudent ? "a student" : "not a student"}.`);

//Adding additional variables for type coercion exercise

const ageString = "25";
const ageNumber = 25;

//Comparing the 2 variables above

console.log(ageString == ageNumber);
console.log(ageString === ageNumber);

//Printing their types

console.log(typeof ageString);
console.log(typeof ageNumber);

//If... else if... else conditionals exercise

const score = 80;

if (score >= 90) {
    console.log("A");
} else if (score >= 80) {
    console.log("B");
} else if (score >= 70) {
    console.log("C");
} else if (score >= 60) {
    console.log("D");
} else {
    console.log("F");
}

//Switch statement

switch (true) {
    case (score >= 90):
        console.log("Excellent work!");
        break;
    case (score >= 80):
        console.log("Good job!");
        break;
    case (score >= 70):
        console.log("Keep improving.");
        break;
    case (score >= 60):
        console.log("Try harder.");
        break;
    default:
        console.log("Needs serious effort.")
}

//Ternary operator
score >= 70 ? console.log("You passed.") : console.log("You failed.");