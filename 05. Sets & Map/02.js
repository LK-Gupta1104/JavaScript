// Sets = It is a Iterable

// It stores data
// Sets also have their own method
// no index based access
// Order is not guranted
// Unique items only (No duplicate allowed)


const number = new Set([1,2,6,9,4,3])
number.add(5)
number.add(6)    //will not work as it is duplicate
console.log(number)
console.log(number[3])   //returns undefined as no index based acces is Set

// Adding value in empty set
const intro = ["hi","hello", "Namaste","Khamba kahni"]

const num = new Set();
num.add(5)
num.add(3)
num.add(5)  //duplicate element so will be discarded
num.add(8)
num.add(1)
num.add(intro)  //we can store different data type in the "Set"
num.add(intro)  //this will not be added because of duplicate element
num.add(["i","am","coder"])
num.add(["i","am","coder"])
// Above both array will be added because they will be located in different memory location in array
// When we create a new array a new memory is allocated it doesn't matter that whether their elements 
// are same or not
console.log(num)


// Has method
// Used to find out that whether the element is present or not in the set
// Returns boolean value ie. true or false
// for eg. let's check that above Set has 7 in it or not
console.log(num.has(7))  // returns false as it is not present


const myarr = [9,9,6,8,4,4,7,1]
const uniqueMyarr = new Set(myarr)
console.log(myarr)
console.log(uniqueMyarr)

// Let's verify it by using set properties

console.log(uniqueMyarr.length)   //undefined as it is set
// Let's iterate over the set
for( const unique of uniqueMyarr){
    console.log(unique)  //will work fine as it is iterable
}

let i=0;
for(const element of uniqueMyarr){
    i++
}
console.log("i = "+i)
