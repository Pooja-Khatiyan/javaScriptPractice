//1. no param no return
let print = () => console.log('hello');
print();

//2. one param without return
let num = (a) => console.log(a + 10);
num(10);

let bill = (billing) => console.log(billing + 1000);
bill(1000);

let b = (bill) => console.log(`billing amount : ${bill + 90}`);
b(100);

let c = (amount) => {
    console.log(amount + 10)
    console.log('amount is paid')
    console.log('good to go')
};
c(100);

//3. with param and return

let d = (num) => num + 10;
let e = d(10);
console.log(e);

let result = (name) => name.toLowerCase();
let expectedResult = result('TESTING');
console.log(expectedResult);

//2 param
let login = (userName, password) => console.log('user is successfully login with :', userName, password);
login('pooja@yopmail.com', 'Test@1234');

let tot = (a, b) => a + b;
let sumTot = tot(10, 80);
console.log(sumTot);

let driver = (browserName) => {
    switch (browserName.toLowerCase().trim()) {
        case 'chrome':
            console.log('launch chrome');
            return true;
        case 'firefox':
            console.log('launch firefox');
            return true;
        case 'edge':
            console.log('launch edge');
            return true;
        case 'safari':
            console.log('launch safari');
            return true;

        default:
            console.log('please pass the correct browser :', browserName);
            return false;
    }
};

let initDriver = driver('chrome');
console.log(initDriver);

let s = (...details) => {
    console.log(details)
    console.log(details.length)
    return 1;
}

let detail = s('pooja', 'vihan', 'shiva');
console.log(detail);


let add = num => num + 100;
let sum = add(5);
console.log(sum);