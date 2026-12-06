//1. simple function no input & no return
//test(); function hoisting is allowed
function test(){
    console.log('test');
}
test();

//2. no input , return something
function getTrainerName (){
    console.log('get trainer name');
    return 'pooja';
}

console.log(typeof getTrainerName);
let trainerName = getTrainerName();
console.log(trainerName);

//3. some input , some return
/**
 * 
 * @param {number} a 
 * @param {number} b 
 * @returns 
 */
function sum(a,b){
console.log('sum of two number');
let c = a+b;
return c;
}

console.log(sum(10,20));
console.log(sum('JS',20));
console.log(sum('java',' coding'));

function studentMarks(stName){
let marks = -1;
if(stName === 'pooja'){
    marks = 100;
}else if(stName === 'uday'){
marks = 90;
}else if(stName === 'siya'){
marks = 80;
}else{
    console.log(`${stName} is not found`);
}
return marks;
}
console.log(studentMarks('si'));

console.log('=====================');
function stMarks(stName){
if(stName === 'pooja'){
    return 100;
}else if(stName === 'uday'){
return 90;
}else if(stName === 'siya'){
return 80;
}else{
    console.log(`${stName} is not found`);
    return -1;
}
}
console.log(stMarks('pooja'));


console.log('----------------');
/**
 * 
 * @param {String} stName 
 */
function getStMarks(stName){
    console.log(`getting marks of student : ${stName} `);
switch(stName.trim().toLowerCase()){
case 'ravi':
    return 100;
case 'diya':
    return 90;
case 'siya':
    return 80;
case 'riya':
    return 95;
default:
    console.log(`${stName} is not found`);
    return -1;
}
}
let st = getStMarks('ravi');
console.log(st);