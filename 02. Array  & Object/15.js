// Nested Destructuring in JavaScript

const  user= [
    {userId :1, name :"Monu", gender : "male"},
    {userId :2, name : "Simran", gender : "female"},
    {userId: 3, name : "Narender", gender : "Gay"}
]

const [{userId : user1UserId}, {name : user2name, gender : user2gender}, {gender : user3gender}] = user;

console.log(user1UserId); 
console.log(user2name);  
console.log(user2gender);
console.log(user3gender);