// How to clone an array
// We can clone an array using the slice method and spread operator.

let arr1 = ["hi","bye", "hello"];

// Using slice method
let arr2 = arr1.slice();
console.log(arr2);
console.log(arr1 === arr2); // false
// Reason : because they are two different arrays in memory

// Using spread operator(...)
let arr3 = [...arr1];
console.log(arr3);
console.log(arr1 === arr3); // false
// Reason : because they are two different arrays in memory


// How to concatenate two arrays
let arr4 = [].concat(arr1,["welcome", "goodbye"],"Namaste");
console.log(arr4);

// Using spread operator
let arr5 = [...arr1, "Chl nikal", "come inside"]
console.log(arr5);

