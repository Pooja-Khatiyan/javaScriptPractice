//duplicate declaration is allowed
var x = 10;
var x = 20;

//hoisting
console.log(a);
var a = 50;

//in let duplicate declarartion is not allowed 
console.log(b);
let b = 10;
b = 20; // reinitialization is allowed
console.log(b);

const PI = 3.14;
console.log(PI);
PI = 14.4;
console.log(PI);