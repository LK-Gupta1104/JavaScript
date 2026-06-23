// Maps :-
// It is an Iterable

// It stores data in ordered fashion
// Stores key value pair(like objects)
// But here duplicate keys are nor allowed like objects

// Difference between object and maps :-
// --Object can only have string and symbols
// --But in maps you can store anything as key like array, number string

// Object literal
// key -> String(99.9% of time)
// key -> symbol (very rarely)
// For eg let's check data of this below obeject elements
const person = {
    name : "Munna Michael",
    age : 19,
    1 : "one"
} 
console.log(person.name)
console.log(person.age)
console.log(person[1])

for(let key in person){
    console.log(typeof key)
}


// Key value pair using Map()
const person2 = new Map()
console.log(person2)

// Adding key value using set method
person2.set("name", "KD")
person2.set("age",22)
person2.set(1, "AI")
console.log(person2)
// Accessing elements using get method
console.log(person2.get('name'))
console.log(person2.get(1))

// Printing only keys without values
console.log(person2.keys())
// MapIterator = .keys() give all the keys in an objects but maps are iterable so we can use "for of "
//                loop on maps

for(let keys of person2){
    console.log(keys)
}

// Now in key we are getting arrays with first index as key and second as it's value
// Recall array destructuring 

//  for(const key,value of person2){
//     console.log(key,value)  //WILL GIVE ERROR 
// }

for(const [key,value] of person2){
    console.log(key,value);
}

const employee = new Map([["firstname","Allah"],["age", "5"]])
console.log(employee)


// Real life example
const admi = {
    name : "Satish ",
    age : 16
}
const extraInfo = new Map()
extraInfo.set(admi, {"hobby":"dance", "Status" :"Rich"})
console.log(admi.name)
console.log(extraInfo.get(admi).hobby)