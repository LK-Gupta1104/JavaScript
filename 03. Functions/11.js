// Callback function
// When we call a function and that function in argument is calling another function that situation
// is known as callback function
// There is a convention that we name callback funtion as callback in argument

const func2 = name => {console.log(`haan bhai ${name}`)}

function func1(Callback){
    // We need a callback function as a callback
    console.log("Inside func1");
    Callback("monu")  //now func1 called fun2
}
func1(func2)  //passes fun2 to func1
