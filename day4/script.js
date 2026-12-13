
console.log("STUDENT INFORMATION MANAGEMENT");


// 1. JAVASCRIPT TOKENS

let studentName = "Trilok";
let age = 21;

console.log("Name:", studentName);
console.log("Age:", age);

let total = 100 + 50;

console.log("Total:", total);


// 2. VARIABLES

console.log("VARIABLES");

// var
var college = "SRGEC";
console.log(college);

var college = "SRGEC Gudlavalleru";
console.log(college);

// let
let course = "IT";
console.log(course);

course = "Computer Science";
console.log(course);

// const
const rollNumber = "22IT001";
console.log(rollNumber);


// 3. HOISTING

console.log("HOISTING");

// var hoisting
console.log(a);
var a = 10;
console.log(a);

// let hoisting
// let cannot be accessed before declaration
let b = 20;
console.log(b);

// const hoisting
// const cannot be accessed before declaration
const c = 30;
console.log(c);


// 4. DATA TYPES

console.log("DATA TYPES");

let num = 100;
let str = "JavaScript";
let bool = true;
let und;
let nul = null;
let big = 123456789n;
let sym = Symbol("ID");
let obj = { name: "Trilok", age: 21 };

console.log(num, typeof num);
console.log(str, typeof str);
console.log(bool, typeof bool);
console.log(und, typeof und);
console.log(nul, typeof nul);
console.log(big, typeof big);
console.log(sym, typeof sym);
console.log(obj, typeof obj);


// 5. STUDENT ARRAY

console.log("STUDENT ARRAY");

let students = [
    "Trilok",
    "Teja",
    "Thanuj",
    "Arjun",
    "Rahul",
    "Kiran",
    "Manoj",
    "Varun",
    "Sandeep",
    "Praveen"
];

console.log("Original:", students);


// 6. PUSH

students.push("Ravi");
console.log("Push:", students);


// 7. POP

students.pop();
console.log("Pop:", students);


// 8. SHIFT

students.shift();
console.log("Shift:", students);


// 9. UNSHIFT

students.unshift("Anil");
console.log("Unshift:", students);


// 10. SLICE

console.log("Slice:", students.slice(1, 4));


// 11. SPLICE

students.splice(2, 1, "Naveen");
console.log("Splice:", students);


// 12. INDEXOF

console.log("IndexOf:", students.indexOf("Rahul"));


// 13. INCLUDES

console.log("Includes:", students.includes("Teja"));


// 14. JOIN

console.log("Join:", students.join(","));


// 15. CONCAT

let newStudents = ["Ravi", "Vijay"];

let allStudents = students.concat(newStudents);

console.log("Concat:", allStudents);


// 16. REVERSE

let reverseStudents = [...students];

reverseStudents.reverse();

console.log("Reverse:", reverseStudents);


// 17. SORT

let sortStudents = [...students];

sortStudents.sort();

console.log("Sort:", sortStudents);


// 18. FOREACH

console.log("ForEach:");

students.forEach(function(name) {
    console.log(name);
});


// 19. MAP

let upperNames = students.map(function(name) {
    return name.toUpperCase();
});

console.log("Map:", upperNames);


// 20. FILTER

let filteredStudents = students.filter(function(name) {
    return name.length > 5;
});

console.log("Filter:", filteredStudents);


// 21. FIND

let foundStudent = students.find(function(name) {
    return name.startsWith("T");
});

console.log("Find:", foundStudent);


console.log("APPLICATION COMPLETED");
