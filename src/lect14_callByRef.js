let user = {
    name: 'Pooja',
    age: 36,
    dept: 'QA'
}

function userData(userObj) {
    userObj.age = 40;
    userObj.zipcode = 10101;
     console.log(userObj);
}
userData(user);
console.log(user.age);
console.log(user.zipcode);
//userData(user.age);