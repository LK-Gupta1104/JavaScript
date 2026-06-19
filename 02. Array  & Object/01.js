// Intro to Arrays
// It is referance data type that can hold multiple values in a single variable
// Ordered collection of values

// How to create an array
let fruits = ["Apple", "Banana", "Mango", "Grapes"];
let numbers = [1,2,3,4,5];
let mixed = [1,2,2.3, "Hello", null, true, undefined, [1,2,3]];
console.log(fruits);
console.log(numbers);
console.log(mixed);

// How to access values from an array :- via indexing
console.log(fruits[2]);
console.log(numbers[3]);
console.log(mixed[0]);

let obj = {}
// Array is an object
console.log(typeof fruits);
console.log(typeof obj);

// So how to check if a variable is an array or not
console.log(Array.isArray(fruits));
console.log(Array.isArray(obj));    