//primitive data type
//1.number
let a = 10;
console.log(a);
console.log(typeof (a));

let b = 12.22;
console.log(b);
console.log(typeof b);

const pi = 3.14;
console.log(typeof pi);

//2.string
let firstName = 'pooja';
console.log(typeof firstName);

let c = "";
console.log(typeof c);
let d = 'Y';
console.log(typeof d);

//3.boolean
let flag = true;
flag = false;
console.log(flag);
console.log(typeof flag);

//4. bigint : support addition , sub ,multiplication, division only with bigint else through error.
let e = 10n;
console.log(e);
console.log(typeof e);
//console.log(b+e); typeError

//5. null
let data = null;
console.log(data);
console.log(typeof data); // existing bug in JS as object is non primitive and shown as default value for primitive type


//6. undefined
 let x ;
 console.log(typeof x);

 //range for the null and undefine dependes on the enginee(in case of nodejs V8) ; vary from 0 - 8 bytes