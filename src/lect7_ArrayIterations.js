let num = [10,20,30,40,50];

console.log('-------loop---------');
for(let i =0 ; i< num.length ; i++){
console.log(num[i]);
}

console.log('-------reverse loop---------');
for(let i =num.length-1 ; i>=0 ; i--){
console.log(num[i]);
}

console.log('-------for of loop---------');

for(let e of num){
    console.log(e);
}
console.log('-----**reverse for of loop -------');
let c = num.length-1;
for (let e of num){
    e = c;
console.log(num[e]);
c--;
}

console.log('-------for in loop : give indexes---------');
for(let e in num){
    console.log(e);
}
console.log('--------index with values-------');
for(let e in num){
    console.log(e +" : " + num[e]);
}

console.log('---------------------');
let empData = ['pooja',35, 'SDET1', 'IBM', 18.80, true];
for(let e of empData){
console.log(e);
if(e === 'SDET1'){
    console.log('18% hike');
    break;
}
}

let count = empData.length-1;
for(let e of empData){
    e = count;
    console.log(empData[e]);
    count --;
}