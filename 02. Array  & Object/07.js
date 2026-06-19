// "For of" and "For in" Loops

// For of = Is is used to access the values of an iterable object like an array, string, etc.
// For in = Is is used to access the keys of an object or the index of an array.

const beverage = ["water","milk","juice", "tea", "coffee"];

// Using "for of" loop to access the values of the array
for(let item of beverage){
    console.log(item);
}

// Using "for in" loop to access the index of the array
for(let index in beverage){
    console.log(index);
}
// to access the value of array using "for in" loop, we can use indexes:-
for(let index in beverage){
    console.log(beverage[index]);   
}
