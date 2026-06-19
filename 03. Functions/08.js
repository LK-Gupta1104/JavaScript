// Default Paramter

// If we don't give parameter enough argument value then it can also use it's default parameter
// value which is given to it during function declaration

const sum = function(num1 ,num2=3){
    return num1+num2;
}
console.log(sum(2,6))  //using actual parameter
console.log(sum(3))     //It will use default parameter value of num2 ie 3