let num =[10,20,30,40];
console.log(num);
//num [-1] =0;
num [4] = 50;
num [7] = 100;
num [-1] =0;
console.log(num);
//console.log(num[-2]);
// console.log(num[9]);

let ctName = ['Tom','Jerry'];
console.log(typeof ctName);
ctName[4]='bulbulle';
console.log(ctName);

console.log('---------with const --------------');
const c = [10 , 20 ,30];
//const c = [16,17,18]; with const duplicate declartion is not allowed
//c =[11,12,13];//with const duplicate declartion is not allowed
c[0] = 11;
c[1]=21;
c[2]=31;
console.log(c);

console.log('----------- with let-------------');
let le = [10,20,30];
le = [11,21,31];
console.log(le);

console.log('-----------------------------');
let product = ['imac','macBook','samsung galaxy'];
console.log(product);
console.log(typeof product);

console.log('------Another way of declaring array-------');
let no = Array.of(1,2,3,4,5);
console.log(no);

console.log('------ **To char Array** ------');
//only in case string we are can convert to char array in case of num we will get the empty array
let pro = Array.from('javascript');
console.log(pro);

let nun = Array.from(12345);
console.log(nun);