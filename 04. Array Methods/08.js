// Some 
// It working principle as same as every but it returns true even if one of element is true

const usercart = [
    {prodId : 1, prodname : "iPhone",  price : 65000},
    {prodId : 2, prodname : "macbook", price : 120000},
    {prodId : 3, prodname : "iPad",    price : 35000},
    {prodId : 4, prodname : "pencil",  price : 5000},
    {prodId : 5, prodname : "airpod",  price : 15000},
]

const check = usercart.some(pric => pric.price>100000)
console.log(check)