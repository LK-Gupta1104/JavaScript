// Break and Continue

// Break :- It ends the continous flow of program and takes you out of loop
// Continue :- It also ends the continous flow of program but restarts from next iteration

for(let i=1; i<=10; i++){
    if(i==5)
        break;
    console.log(i);
}

for(let i=1; i<=10; i++){
    if(i==5)
        continue;
    console.log(i);
}