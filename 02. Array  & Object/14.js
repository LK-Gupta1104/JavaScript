// Objects inside array
// This is very useful in real world application

const users = [
    user1 = {userId : 1, name : "Monu", gender : "male"},
    user2 = {userId : 2, name : "Krishna", gender : "male"},
    user3 = {userId : 3, name : "Ashu", gender : "male"},
    user2 = {userId : 4, name : "Ashish", gender : "male"},
]

for(user of users){
    console.log(user.name)
    console.log(user);
}