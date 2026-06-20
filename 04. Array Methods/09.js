// Fill
// To fill array elemetn with same value we can use it
// Also we can specify the range of index
// value,  start,  end

// Let's make an array filled with 28
const myArray = new Array(15).fill(28)
console.log(myArray)    //fill the array with 28 value that to 15 times


// Changing in existing array
const arr= [1,2,3,4,5,6,7,8,9,12]
arr.fill(69,3,8)   //(value, start, end)
console.log(arr)