let u1 ={
    name : 'shiva',
    age : 32,
    state : 'up'
};

let u2 ={
    name : 'anshul',
    age : 38,
    state : 'up'
};

let u3 ={
    name : 'vihan',
    age : 8,
    state : 'up'
};

let u4 = {
    name : 'pooja',
    age : 35,
    state : 'punjab'
};
console.log(u1);
console.log(u2);
console.log(u3);
console.log(u4);

console.log('------*****------')
u1 = u2;
console.log(u1);
console.log(u2);
console.log(u3);
console.log(u4);

console.log('------*****------')
u2 = u3;
console.log(u1);
console.log(u2);
console.log(u3);
console.log(u4);

console.log('------*****------')
u3 = u4;
console.log(u1);
console.log(u2);
console.log(u3);
console.log(u4);

console.log('------*****------')
u4 = u1;
console.log(u1);
console.log(u2);
console.log(u3);
console.log(u4);