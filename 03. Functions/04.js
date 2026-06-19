// Hoisting :- Calling a function before declaring
// Function declaration are hoisted means we can't call it before declaration

hello()
function hello(){
    console.log("Hello bhaisahab ")   //it will work because funtion expresstion are not hoisted
}

greet();
const greet = function(){
    console.log("Ram Ram ") //It will give error because we can't use greet function before initailisation
                           // because function declartion are hoited    
}