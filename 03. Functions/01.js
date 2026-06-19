// While programming we sometime face situation where we have to repeat same code again and again.
// But writing same code again and again is tidious and increses the length of a program

// In programming there we follow DRY principle i.e, "Don't Repeat Yourself"
// To acheive this we use functions in programming

// Now let's create our own function

// Situation : you pass a name to a function where it have to print that name saying happy
// birthday name. For eg if you pass danny to name it prints happy birthday danny

function happyBirthday(name){
    console.log(`Happy birthday to you${name}`)
}
happyBirthday("Johnny")  //Calling our function and passing argument into the braces


// Now let's create few more function
function isEven(num){
    if(num%2===0)
        return true
    else
        return false
}
console.log(isEven(5))


function firstChar(City){
    return City[0];
}
console.log(firstChar("Lucknow"))


function find(source, target){
    for(let sources of source){
        if(sources === target){
            return true
        }
    }
    return false
}
let arr = ["Virat", "Rohit", "Shikhar", "Mahender", "Suresh"];
console.log(find(arr, "Mahender"))
