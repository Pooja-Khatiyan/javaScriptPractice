let [a, b, c] = [10, 20, 30];
console.log(a, b, c);

let arr = [40, 50, 60];
let [x, y, z] = arr;
console.log(x, z);
console.log(arr);

let [d, , e] = arr;
console.log(d, e);

//default value
let ar = [10];
let [a1, b1 = 50] = ar;
console.log(a1, b1);

//value get updated from default to defined
let ar1 = [10, 60];
let [a11, b11 = 50] = ar1;
console.log(a11, b11);

let num = [10, 20, 30, 40];
let [t, ...pop] = num;
console.log(t);
console.log(pop);


//object destructuring
let user = {
    name: 'Tom',
    age: 35
}

let { name, age } = user;
console.log(name, age);

//if instead of defined key we use any other key to map we get undefined
// let{username , userage} = user;
// console.log(username,userage);

let customer = {
    name: 'Peter',
    age: 30,
    city: 'LA',
    zip: 101010
};

function getOrder({ name, city }) {
    console.log(name, city);
}
//call by reference concept with object destructuring
getOrder(customer);

let page = {
    browserName: 'chrome',
    headless: true,
    url: 'https://www.google.com',
    footer: ['career', 'newsletter', 'about us'],
    title: 'login'
}

function launchBrowser({ title, url, footer }) {
    console.log(title, url, footer);
}

launchBrowser(page);

