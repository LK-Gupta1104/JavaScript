// Optional Chaining

const user = {
    name: "MKD",
    // address: {Area : "DCM"}
}
console.log(user.name);
console.log(user?.name);

// console.log(user.address.Area)  //This will give error if area is not present
console.log(user?.address?.Area)  //But this not give error