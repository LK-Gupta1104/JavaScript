// Rest Parameter

// If there are more value in the parameter than the argument then we can wrap up rest values in
// the last formal parameter i.e last argument using spread operator(...)

function myfunc(a,b,...c){
    console.log(a);
    console.log(b);
    console.log(c);
}
myfunc(9,3,1,5,6,2,3,8,6,7)

function addAll(...number){
    let total = 0;
    for(let value of number){
        total += value;
    }
    return total
}
var num = addAll(9,7,1,1,3,8,4,7,7,1)
console.log(num)