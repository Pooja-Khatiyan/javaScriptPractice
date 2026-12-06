let user ={
    name : 'Pooja',
    age : 35,
    isActive : true,
    salary : 18.75,
};

//JS Object to JSON String
let userJson = JSON.stringify(user,null ,2);//to beautify the output
console.log(userJson);
console.log(typeof userJson);

//JSON String to JS Object : deseralization
let userObj = JSON.parse(userJson);
console.log(userObj);
console.log(typeof userObj);
console.log(user.name === userObj.name);

console.log('************************');
let customer ={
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

let custJson = JSON.stringify(customer,null,2);
console.log(custJson);
console.log(typeof custJson);

let custObj = JSON.parse(custJson);
console.log(custObj);
console.log(typeof custObj);

console.log(customer.devices.length === custObj.devices.length);