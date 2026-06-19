// Strings Methods :-

// 1. trim() =  used to remove the extra spaces from start & end
// 2. toUpperCase() = to convert string on capital letters
// 3. toLowerCase() = to convert string on lower case letter
// 4. slice() = to get a substring from any start to end index

let lastName = "   BhattaCHarya    "
console.log(lastName)

let newString = lastName.trim();
console.log(newString)

console.log(newString.toUpperCase());

console.log(newString.toLowerCase());

let name = newString.slice(6);
console.log(name)