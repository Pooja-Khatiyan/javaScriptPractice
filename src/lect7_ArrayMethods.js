console.log('----------push-----------');
//insert at the last index
let num = [10,20,30,40];
num.push(50);
console.log(num);
console.log('----------pop-----------');
//remove from the last index
num.pop();
console.log(num);

console.log('----------unshift-----------');
//insert at the begining
num.unshift(0);
console.log(num);

console.log('----------shift-----------');
//remove from the begining
num.shift();
console.log(num);

console.log('----------**splice***-----------');
let fruits =['apple','mango','pear','banana'];
fruits.splice(0,0,'cherry','berries'); //at index, how much u want to remove, what u want to add
console.log(fruits);
fruits.splice(4,1,'custerapple','pineapple');
console.log(fruits);
console.log('*************');
fruits.splice(fruits.length-1,1);
console.log(fruits);

console.log('---------1st occurence----------');
let marks =[10,2,3,4,10,11,12,10];
console.log(marks.indexOf(10));
console.log('---------2nd occurence----------');
console.log(marks.indexOf(10,marks.indexOf(10)+1));
console.log('---------3rd occurence----------');
let val = marks.indexOf(10,marks.indexOf(10)+1);
console.log(marks.indexOf(10,val + 1));