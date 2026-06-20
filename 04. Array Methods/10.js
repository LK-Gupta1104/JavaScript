// Splice method
// It mutate the array
// splice(start, delete{specify the number to be deleted}, insert)
// This method is mainly used for inserting and deleting elements in array

const arr = ["item1", "item2", "item3", "item4"]
console.log(arr)

// Deleting the element
const deletedArr = arr.splice(1,1)
console.log(deletedArr)

// Inserting the element
arr.splice(0,0,"item0")
console.log(arr)

// Insert and delete together
arr.splice(2,1,"New Item")
console.log(arr)
