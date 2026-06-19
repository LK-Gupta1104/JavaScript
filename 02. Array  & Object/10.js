// How to iterate over an object

const person = {
    name: "Lalit Gupta",
    age: 22,
    hobbies: ["sleeping", "mastaurbating", "randi-rona", "khayali-pulao"],
};

// 1. for in loop
for(let key in person){
    // console.log(key);           // to print the key
    // console.log(person[key]);  //to print value 
    console.log(key, " : ", person[key])  //to print both key and value
} 

// 2. Object.keys() method
const keys = Object.keys(person);
console.log(keys)    // it will return an array of keys

// 3. Object.values() method
const values = Object.values(person);
console.log(values)  // it will return an array of values   