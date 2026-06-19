// Nested If-else
// It is nothing just another if else inside a if-else block

// Let's build guess a number game
// Winning no. is 23

let winNumber = 23;
let userGuess = +prompt("Guess a number")

if(userGuess === winNumber){
    console.log("You win, correct number");
}
else{
    if(userGuess < winNumber){
        console.log("Number too less");
    }
    else{
        console.log("Number too high");
    }
}