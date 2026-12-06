let u1 = {
     name : 'anshul',
    age : 38,
    state : 'up'
};

let u2 = {
     name : 'pooja',
    age : 35,
    state : 'punjab'
};

let u3 = {};

console.log(u1);
console.log(u2);
console.log(u3);

console.log('*****************');
u1 = u2 ;
console.log(u1);
console.log(u2);
console.log(u3);

console.log('*****************');
u2 = u3 ;
console.log(u1);
console.log(u2);
console.log(u3);

console.log('*****************');
u3 = u1 ;
console.log(u1);
console.log(u2);
console.log(u3);