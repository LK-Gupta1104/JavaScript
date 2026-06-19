// Primitive vs Reference Types :-

// Primitive Types :- these are the types that store the actual value in the variable.
//                    They are immutable, which means that their value cannot be changed once 
//                    it is assigned.
//                    Examples : number, string, boolean, null, undefined, and symbol.

let num1 = 6;
let num2 = num1; // Here we are copying the value of num1 to num2
console.log("value of num1 is "+ num1);
console.log("value of num2 is "+ num2);
num1++;
console.log("after incrementing num1---")
console.log("value of num1 is "+ num1);
console.log("value of num2 is "+ num2);


// Reference Types :- These are the types that store the reference to the actual value in the
//                    variable. They are mutable, which means that their value can be changed
//                    after it is assigned.
//                    Examples : object, array, and function.


let arr1 = ["Aena", "Mena", "Dika"];
let arr2 = arr1;
console.log("value of arr1 is "+ arr1);
console.log("value of arr2 is "+ arr2);
arr1.push("Chika");
console.log("after pushing new element to arr1---")
console.log("value of arr1 is "+ arr1);
console.log("value of arr2 is "+ arr2);

// In the above example, we can see that when we push a new element to arr1, it also 
// changes the value of arr2 because both arr1 and arr2 are referencing the same array in memory.

