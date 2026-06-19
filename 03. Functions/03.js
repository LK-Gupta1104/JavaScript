// Arrow Function
// It is nothing just a another way of writing function in ou code
// Let's see other way of writing function before jumping onto the arrow function

// Function decleration
function isEven(num){
    if(num%2 === 0)
        return "Even Number"
}
console.log(isEven(8))


// Function Declaration
const sum = function(num1, num2){
    return num1+num2
}
console.log(sum(5,3))


// Arrow Function
const mul = (num1, num2) => {
    return num1*num2
}
console.log(mul(5, 3))

// When there is only one parameter then we can remove the braces as well
const iseven = (num) => num%2===0
//   return num?true:false;
console.log(iseven(3))  
