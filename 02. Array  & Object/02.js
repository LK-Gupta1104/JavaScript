// Array Methods

// Push and Pop = Use to add and remove elements from the end of an array
// Shift and Unshit =  Use to add and remove element from the beginning of an array

let fruits = ["Apple", "Banana", "Mango", "Grapes"];
console.log(fruits);

// Pop
fruits.pop();
console.log(fruits);
// Push
fruits.push("Orange");
console.log(fruits);

// Unshift 
fruits.shift();
console.log(fruits);
// Shift
fruits.unshift("Strawberry");
console.log(fruits);

// In general push and pop are faster than shift and unshift because 
// they don't require re-indexing of the array elements.