// Reduce :- It is very useful method
// Take input as callback function
// It also takes default value for accumlator i.e first index value if not provided

const num = [5,6,3,1,7,3,4]
// We want to print sum of all element wtih reduce
const add = num.reduce((accumlator, currentvalue) => accumlator+currentvalue)
console.log(add)
// Let's see how it works behind the scenes in each iteration
// accumlator   currenvalue   return
//    5             6           11
//   11             3           14
//   14             1           15
//   15             7           22
//   22             3           25
//   25             4           29


// Real Life example
const usercart = [
    {prodId : 1, prodname : "iPhone",  price : 65000},
    {prodId : 2, prodname : "macbook", price : 120000},
    {prodId : 3, prodname : "iPad",    price : 35000},
    {prodId : 4, prodname : "pencil",  price : 5000},
]
const bill =  usercart.reduce((total, product) => {
    return total+product.price
},0)
console.log("Total bill : "+ bill)