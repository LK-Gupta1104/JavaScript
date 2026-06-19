// Function inside Function
function calc(){
    console.log("Outer Function")
    const add = function(num1, num2){
        console.log("Inner Function");
        console.log(num1+num2)
    }
    const sqr = (num) => {
        console.log(num*num);
    }

    add(5,3)
    sqr(3)
}
calc()