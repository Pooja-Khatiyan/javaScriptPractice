let user = {
    name : 'aparna',
    age : 35,
    city : 'jaipur',
    isActive: true
};

console.log(user.name);
console.log(user.country);
user.email = 'aparna@yopmail.com';
console.log(user);
console.log(user['city']);

console.log('---------------')
let emp = {
    name : 'appu',
    age : 35,
    email : 'appu@yopmail.com',
    isActive: true,
address: {
    flat : 101,
    city: 'jaipur',
    zip : 2189890
}
};
console.log(emp['address']['city']);
console.log(emp.address.flat);
emp.name = 'aparna choudhary';
console.log(emp);
console.log('---------delete--------');
delete emp.address.zip ;
console.log(emp);