let user1 ={
    name : 'Pooja',
    age : 35,
    isActive : true,
    salary : 18.75,
};

for(let key in user1){
console.log(key + ' : ' + user1[key] );
}

console.log('------------------');
let user ={
    name : 'Pooja',
    age : 35,
    isActive : true,
    salary : 18.75,
    address :{
        flat : 101,
        city : 'Califonia'
    },
    devices : ['iphone','mouse','keyboard']
};

for(let key in user){
console.log(key , ':' , user[key]);
if(key === 'address'){
console.log(user[key]['flat']);
}
}

console.log('------------------');
console.log(user.devices);
console.log(user.devices.length);