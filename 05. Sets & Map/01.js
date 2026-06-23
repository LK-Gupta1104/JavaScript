// Iterables
// are those on which we use with "for of" loop
// String, array are iterables


// String output with for of loop
const name = "monukd01dev"
for(let words of name){
    console.log(words)
}

// Array output with "for of" loop
let crickter = ["Kohli", "Dhoni", "Rohit", "Sehwag", "Ashwin"]
for(let naam of crickter){
    console.log(naam)
}

// Let's try with object
// const detail = {
//     name : "Savita",
//     Occupation : "Bhabhi",
//     Price : "free"
// }
// for(det of detail){
//     console.log(det)    //WIll give error because detail is object and object are not iterables
// }


// Array Like Object
// who have length property
// whose elements can be accessed by indexes
console.log(name.length)
console.log(name[9])
console.log(crickter.length)
console.log(crickter[3])
