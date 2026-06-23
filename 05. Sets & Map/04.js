// Clone using Object.Assign
// object.assign is older than spread operator that's why learning this is important as programmers had
// used in their code earlier

const obj = {
    key1 : "value1",
    key2 : "value2"
}
// const obj1 = obj
// const obj1 = Object.assign(obj)   //Wrong way of doing this
const obj1 = {...obj}

obj["key3"] = "value3"
console.log(obj)
console.log(obj1)