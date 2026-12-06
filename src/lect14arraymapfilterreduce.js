console.log("=============map===========");

let number = [1, 2, 3, 4, 5, 6];
let num = number.map(e => e * 2);
let sq = number.map(e => e * e);
console.log(num);
console.log(sq);

let employeeName = ['pooja', 'vihan', 'shiva', 'anshul'];
let empName = employeeName.map(e => e.toUpperCase());
console.log(empName);

//another way

let userDetail = ['riya', 'diya', 'siya', 'jiya'];
let upper = n => n.toUpperCase();
let user = userDetail.map(upper);
console.log(user);

console.log("==========filter==============");
let nums = [11, 20, 22, 12, 32, 10, 39, 24, 46, 43, 77, 87];
let greaterEqual20 = nums.filter(e => e >= 20);
console.log(greaterEqual20);
let even = nums.filter(e => e % 2 === 0);
console.log(even);

let names = ['priyalaxmi', 'shalani', 'shivani', 'jaishree', 'am', 'she'];
let longName = names.filter(e => e.length > 4);
console.log(longName);

let productName = ['apple air', 'apple mac', 'apple iph', 'samsang galaxy', 'canon'];
//let product = productName.filter(e => e.includes('apple'));
let product = productName.filter(e => e.startsWith('apple'));
let moreFilter = productName.filter(e => e.startsWith('apple')).filter(e => e.includes('mac'));
let transform = productName.filter(p => p.startsWith('apple')).filter(p => p.includes('iph')).
    map(p => p.replace('iph', 'iphone'));
console.log(product);
console.log(moreFilter);
console.log(transform);


console.log("=======reduce=======")

let no = [10, 30, 40, 80, 90];
let totSum = no.reduce((sum, n) => sum + n, 0);
let totSum1 = no.reduce((sum, n) => sum + n, 10);
console.log(totSum1);

let add = ['1234d', ' ', 'sunny enclaves', ' ', ' Mohali', ' ', 'India'];
let compAdd = add.reduce((home, word) => home + word, "");
console.log(compAdd);

//acceptance criteria 
// from array give even number
//square them
//add them

let arr = [1, 3, 4, 5, 6, 7, 8, 9];
let result = arr.filter(e => e % 2 === 0).map(e => e * e).reduce((sum, i) => sum + i, 0);
console.log(result);



let n1 = [1, 2, 3, 4, 5];
let result1 = n1.map(e => e * 2);
console.log(result1);
console.log(n1);
let sq1 = n1.map(e => e * e);
console.log(sq1);

let employee1 = ['pooja', 'loveleen', 'akansha', 'priyanka', 'tom', 'dick'];
let upper1 = employee1.map(e => e.toUpperCase());
let lower1 = upper1.map(e => e.toLowerCase());
console.log(upper1);
console.log(lower1);
let namelength = employee1.filter(e => e.length > 4);
console.log(namelength);

let sample = [12, 56, 89, 14, 20, 35, 28, 30];
let fil = sample.filter(e => e > 30);
console.log(fil);
let eve = sample.filter(e => e % 2 == 0);
console.log(eve);

let ph = ['apple macbook', 'apple iph', 'canon', 'apple air'];
let app = ph.filter(e => e.includes('apple')).filter(p => p.includes('apple'))
    .map(h => h.replace('iph', 'iphone'));
console.log(app);

let empAdd = ['pooja', '83A', 'vasundhara residency', 'muzaffarnagar', 'india'];
let compAdd = empAdd.reduce((first, n) => first + n + " ", '');
console.log(compAdd);

let ques = [2, 9, 4, 13, 37, 65, 6, 8];
let ans = ques.filter(e => e % 2 == 0).map(e => e * e).reduce((sum, e) => sum + e, 0);
console.log(ans);