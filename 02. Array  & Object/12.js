// Spread opeator in object

// It has the same use case as the spread operator in arrays, but it is used to copy 
// properties from one object to another.

const obj1 = {
    key1 : "value1",
    key2 : "value2"
}
const obj2 = {
    key3 : "value3",
    key4 : "value4"
}

const newobj = {...obj1, ...obj2}; 
console.log(newobj)

// We can also add new key value pair while copying the properties from one object to another.
const newobj2 = {...obj1, ...obj2, key5 : "value5"};
console.log(newobj2)

// If we don't give key name then default it will give whole number serial wise
const newobj3 = {..."abcdefghijklmnopqrstuvwxyz"}
console.log(newobj3);