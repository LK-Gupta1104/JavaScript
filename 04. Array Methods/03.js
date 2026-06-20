// filter
// as it's name says it filter the value in an array based on given condition

const num = [1,2,3,4,5,6,7,8,9]

function isEven(num){
    return num%2===0
}
function isOdd(number){
    return number%2!==0
}

const even = num.filter(isEven)
const odd = num.filter(isOdd)

console.log("Even : "+even)
console.log("Odd : "+odd)
