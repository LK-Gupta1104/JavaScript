// Block Vs Function scope

// let and const are block scope i.e cannot be accessed from outside the block
// var is function scope, it can get accessed from anywhere inside a program

{
    // This is a block and it is created by curly braces {}
    const name = "Satish Muthmare"
    let listen = "I'll give you error outside this block"
    var listenagain = "You can access me from anywhere"
    console.log(name)
}
// console.log(listen)   //This will throw error
console.log(listenagain)   // This will never throw error because create with var type

const myname = "Dilip loude"    //This is a function scoped
console.log(myname)    //will never give error
