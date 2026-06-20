// Find 
// Take input as callback function
// returns the first true element
// Pass elements of the array as arguments to the callback function

const actor = ["Robert","Johnny","Michael","Cillan","Will"]
const isLength4 = (hero) =>{
    return hero.length===4
}
console.log(actor.find(isLength4))


// Real example
const usercart = [
    {prodId : 1, prodname : "iPhone",  price : 65000},
    {prodId : 2, prodname : "macbook", price : 120000},
    {prodId : 3, prodname : "iPad",    price : 35000},
    {prodId : 4, prodname : "pencil",  price : 5000},
    {prodId : 5, prodname : "airpod",  price : 15000},
]

const search = usercart.find(product => product.price<50000)
console.log(search)