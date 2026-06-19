// typeof operator :- used to check what is the data type of a operator

// Data type = Below are some primitive data type
// 1. String "Andaman"
// 2. Number 4, 8, 5.2
// 3. Boolean
// 4. Undefined
// 5. Null
// 6. BigInt
// 7. Symbol

let age = 22;
let name = "Sagar";

console.log(typeof(age));
console.log(typeof(name));


// Convert number to string i.e 22 -> "22"
age = age + "";
console.log(typeof age);

// Conver string to number i.e "22" -> 22
name = +"sagar"
console.log(typeof name)


// Also we can use direct method for them i.e String() and Number()
let subject = "English";
let marks = 85;
console.log(subject)
console.log(marks)

subject = Number(subject);
marks = String(marks);
console.log(typeof subject)
console.log(typeof marks)

