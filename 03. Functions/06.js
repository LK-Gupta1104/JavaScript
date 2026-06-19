// Lexical Scope
// Lexical enviournment
// Lexical enviourment chaining

const myvar = "Global one";
function main(){
    const myvar = "value1";
    const func1 = function(){
        const myvar = "changed";
        console.log("Inside func1 ", myvar)
    }
    const func2 = function(){
        console.log("Inside func2 ", myvar)
    }
    
    func1()
    func2()
}
main()
console.log(myvar)

// Every fucntion first checks it's scope and then it's lexical enviournment and chain continues, like that
