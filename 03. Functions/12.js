// Function returing function
// Nothing just a function that accepts or returns another function as higher order function

function myfunc(){
    function hello(){
        console.log("Hello from nested function")
    }
    return hello()
}
 myfunc()
