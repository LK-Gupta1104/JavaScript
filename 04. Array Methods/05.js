// Sort
// Mutate the array
// It sort in ascending order but on the ascii value basis

// It converts the number into string and then sort according to the ascii value of first character
// of the string


// Sorting the below string
const name = ["Varun", "Simran", "Narender","Monu", "Santosh"]
console.log(name.sort())

    
// Sorting the number 
const num = [1500,400,6,84,73,2]
console.log(num.sort())
// Expected output = [2,6,73,84,400,1500]
// Real output = [1500,2,400,6,73,84]

// To resolve the issue
console.log(num.sort((a,b) => a-b))

// Let's see how that code works
// For eg. 1500 and 400
// a-b ----> 1100
// a-b ----> positive(greater than 0) ----> b,a
// 400,1500

// a-b(6,84) ----> -78
// a-b ----> Negative(less than 0) ----> a,b
// 6,84


// Real life example
const usercart = [
    {prodId : 1, prodname : "iPhone",  price : 65000},
    {prodId : 2, prodname : "macbook", price : 120000},
    {prodId : 3, prodname : "iPad",    price : 35000},
    {prodId : 4, prodname : "pencil",  price : 5000},
    {prodId : 5, prodname : "airpod",  price : 15000},
]

// Not we don't want to mutate the array so let's clone it
const priceLowtoHigh = usercart.slice(0).sort((a,b)=>a.price-b.price)
 console.log(priceLowtoHigh)

const priceHightoLow = usercart.slice(0).sort((a,b)=> b.price-a.price) 
console.log(priceHightoLow)