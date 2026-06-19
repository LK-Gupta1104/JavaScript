// Parameter Destructuring :- It is widely used in React and object
// Here while receiving parameter we destructure object and array

const person = {
    name: "Lalit",
    gender: "AlphaMale",
    age : 22
};

const education = {
    course: "B.tech",
    trade: "Computer Science",
    cgpa : 9.2
};

// Accesing it without destructuring
function details(prsn){
    console.log(person.name)
    console.log(person.gender)
    console.log(person.age)
}
details(person)

// Accesing it with destructuring
function info({course,trade,cgpa}){
    console.log(course)
    console.log(trade)
    console.log(cgpa)
}
info(education)