let hiFun = function () {
  console.log('hello JS');
};

let gotHi = function (callback) {
  callback();
}

gotHi(hiFun);

console.log('===========================');

// let add =(a,b) => a + b ;
// let sub =(a,b) => a - b ;
// let mul =(a,b) => a * b ;
// let div =(a,b) => a / b ;


// let calculator = function(a,b, callback){
// console.log(callback(a,b));
// }

// calculator(10,20,add);
// calculator(10,20,mul);
// calculator(100,20,div);

let add = (a, b) => a + b;
let sub = (a, b) => a - b;
let mul = (a, b) => a * b;
let div = (a, b) => a / b;


let calculator = function (a, b, callback) {
  return callback(a, b);
}

let r1 = calculator(10, 20, add);
console.log(r1);
r1 = calculator(10, 20, mul);
console.log(r1);
r1 = calculator(100, 20, div);
console.log(r1);

console.log('======better example=========')

let initDriver = function (browerName) {
  switch (browerName.toLowerCase().trim()) {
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
      console.log('Please pass the correct browser name :', browerName);
      return false;
  }
}

function enterUrl(browerName, url, callback) {
  console.log('starting the test execution....');
  if (callback(browerName)) {
    console.log('enter the url', url);
  }
}

enterUrl('ie', 'https://www.google.com', initDriver);

console.log('=====================');

function myCal(a, b, callback) {
  return callback(a, b);
}

let t = myCal(10, 70, (a, b) => a + b);
console.log(t);

console.log("=====Launch Browser======");

function launchBrowser(browserName, callback) {
  return callback(browserName);
}

let flag = launchBrowser('chrome', (browerName) => {
  switch (browerName.toLowerCase().trim()) {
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
      console.log('Please pass the correct browser name :', browerName);
      return false;

  }
});

if (flag) {
  console.log('enter url')
}

let num = [1,2,3,4,5,6];
num.forEach(e => console.log(e+5));

function calcas(callback, ...x) {
  console.log(callback(...x));
}

let addition = (...a) => {
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum = sum + a[i];
  }
  return sum;
};

calcas(addition, 3, 5, 6, 7);
