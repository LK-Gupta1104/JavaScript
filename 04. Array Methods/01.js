// For each loop
// All method are for array that we create for array first

const numbers = [5, 9, 2, 7, 6];

// Now let's create a function that print the index and multiply each number with the index
const multiply = function(number, index){
    console.log(`Index : ${index}, Number : ${number*index}`)
}

// For loop
for(let i=0; i<numbers.length; i++){
    multiply(numbers[i],i);
}
// For each
numbers.forEach(multiply);

// For Each :- It passed number and index as argument to the callback function
            //    It works as a loop


const users = [
    {firstName : "Monu", quality : "Intelligent"},
    {firstName : "Krishna", quality : "Calm"},
    {firstName : "Ashu", quality : "Confident"},
    {firstName : "Ashish", quality : "Smart"},
    {firstName : "Lalit", quality : "Patient"},
]

users.forEach((user) => console.log(user["firstName"]))