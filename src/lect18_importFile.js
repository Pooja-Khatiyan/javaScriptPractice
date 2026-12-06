//import test1, { name, flag, add, test } from './lect18_exportFile.js';

//to rename the function
import dummyDefault, { name, flag, add as sum, test } from './lect18_exportFile.js';
import { getRandomNumber as num, user, addTwoNum as add } from './lect18_export2.js';

//to import everthing in single go
//import * as utils from './lect18_export2.js' //when using this with default func call them directly as
//utils.default() for functions

console.log(name);
console.log(flag);
console.log(sum(10, 20));
test();
dummyDefault();
let n = num();
console.log(n);
console.log(user.name);
console.log(add(100, 200));
// console.log(utils.addTwoNum(10,20));
// console.log(utils.getRandomNumber());
// console.log(utils.user);