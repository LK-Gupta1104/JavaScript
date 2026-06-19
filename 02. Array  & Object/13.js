// Object destructing :- same as a array destructing

const band ={
    bandName : "Coldplay",
    famousSong : "Yellow",
    year : 1996,
    anotherFamousSong : "Viva la Vida"
}

// let {bandName, famousSong, year , anotherFamousSong} = band

// console.log(bandName);
// console.log(famousSong);
// console.log(year);
// console.log(anotherFamousSong);


// we can also give more than one key value pair in one line
let{bandName, famousSong, ...rest} = band
console.log(bandName);
console.log(famousSong);
console.log(rest);