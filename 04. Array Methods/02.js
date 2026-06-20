// Map:-
// Mostly used in react
// Argument = element and index
// Map takes input as a call back function example :- arrayName.map(callback function)

const numbers = [2,5,8,3,7,6]

const newNum = numbers.map((number,index) => number+index);
console.log(newNum)

// But what will happen if you not return anything
const newarray = numbers.map((number,index) => {

})
console.log(newarray)
// It will return array of all element with undefined
// That's why it is crucial to return 


// Real life example (Let's store username in array)
const users = [
    {firstName : "Monu", quality : "Intelligent"},
    {firstName : "Krishna", quality : "Calm"},
    {firstName : "Ashu", quality : "Confident"},
    {firstName : "Ashish", quality : "Smart"},
    {firstName : "Lalit", quality : "Patient"},
]
const qual = users.map(user => user.quality)
console.log(qual)