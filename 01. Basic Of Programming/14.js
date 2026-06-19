// &&(And) , ||(Or) operator

let nationality = "Indian"
age = 24;

if(nationality==="Indian" && age>=18){
    console.log("You can vote");
}
else{
    console.log("You can't vote"); 
}

if(nationality !== "indian" || age<18 ){
    console.log("You go from here kid")
}
else{
    console.log("Come Inside kid")
}