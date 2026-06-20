// Every
// Input me yeh callback function leta hai
// Output me boolean value deta hai i.e True or False

// It will return true if EVERY iteration of callback returns true and even if it fails at one condition
// so it will return false


// Let's check both the array whether they contain all even values or not
const num1 = [2,4,6,8,12];
const num2 = [2,4,6,8,12, 3];
const ans1 = num1.every(num => num%2===0);
const ans2 = num2.every(numb => numb%2===0)
console.log(ans1)     //True
console.log(ans2)    //False because of 3


// some real stuff
// check whether all element contains price less than 30000
const gadget = [
    {prodId : 1, prodname : "mobile",    price : 12000},
    {prodId : 2, prodname : "tablet",    price : 9000},
    {prodId : 3, prodname : "laptop",    price : 25000},
    {prodId : 4, prodname : "headphone", price : 1500},
    {prodId : 5, prodname : "keyboard",  price : 800},
]

const filter = gadget.every(rate => rate.price<30000)
console.log(filter)