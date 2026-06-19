// Using const in reference data type instead of var

const food = ["dal", "roti", "baigan", "bhat", "raita"];
console.log(food);
food.pop();
food.unshift("rajma")
console.log(food);

// We can perform all operations on the array but we cannot reassign the array to a new value.
//  For example, if we try to do food = ["lassi", "rasmalai"], it will throw an error.

// food = ["lassi", "rasmalai"]; // This will throw an error because we cannot reassign a const variable.
// console.log(food);