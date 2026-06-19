// OBJECTS

// Array are good but not sufficient for real world data.
// For example, if we want to store information about a person, we can use an array
//  but it is not very efficient because we have to remember the index of each piece of information.

// Objects store data in key-value pairs.
// Objects don't have index like arrays


// How to create an object
const person = {
    name: "Lalit Gupta",
    age: 22,
    hobbies: ["sleeping", "mastaurbating", "randi-rona", "khayali-pulao"],
};
console.log(person);

// How to add a new key-value pair to an object
person.gender = "male";     //dot notation
person["city"] = "Delhi";  //bracker notation
console.log(person);

// How to access the value of an object
console.log(person.name);            //dot notation
console.log(person["hobbies"]);     //bracket notation
console.log(person.hobbies[1]);    //accessing the value of an array inside an object with dot notation
console.log(person["hobbies"][2]) //accessing the value of an array inside an object with bracket notation