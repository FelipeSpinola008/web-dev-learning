// regular function
function sum(a, b) {
    return a + b;
}
// calling sum function
const value = sum(2, 5); 
//console.log(value);

// function expression
const square = function (number) {
    return number * number;
}
// calling function expression
//console.log("Here we're calling square function:\n" + square(5));

// arrow function
const factorial = (n) => {
    if (n === 0 || n === 1 ) {
        return 1;
    }
    return n * factorial(n - 1);
}

//console.log(factorial(5))

// Testing Json
const jsonObject = [ 
    {name: "Felipe Spinola de proença", age: 15},
    {name: "Yasmin Ribeiro dos Santos Spinola", age: 21}
]

const isItAproved = (name, age) => {
    let hello = console.log("Olá " + name + "!")
   
    if(age => 18) {
        console.log("você pode tirar carteira de motorista");
    } else {
        console.log("Faltam alguns anos para que você possa tirar a sonhada CNH")
    }
    return hello
}
