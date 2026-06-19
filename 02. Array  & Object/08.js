// Array destructuring
// it allows us to unpack values from arrays into distinct variables

const name = ["John", "Doe", 30, "Developer"];

// without destructuring
const firstName = name[0]
const lastName = name[1]
const age = name[2]
const profession = name[3]

console.log("Without destructuring :- ")
console.log(firstName); // John
console.log(lastName); // Doe
console.log(age); // 30
console.log(profession); // Developer   


console.log("   ")


// with destructuring
const [nam, last, umar, work] = name;

console.log("With destructuring :-")
console.log(nam); // John
console.log(last); // Doe
console.log(umar); // 30
console.log(work); // Developer 

// Both will give the same output but with destructuring we can write less code and it is 
// more readable and easier.

