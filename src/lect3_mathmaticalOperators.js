//subtraction
console.log(1-'1'); //0
console.log('-4'-1);
console.log('hello'-5);
console.log(5-'hello');
console.log('hi'-'hello');

//in case of addition it do normal concatination
//multiplication *
console.log(-1 + 1 *1);
console.log(1 * '1');
console.log(1 + '1' -2);

//division
console.log(10 / '2');
console.log('10'/'2');
console.log(5 + '10'/'2');
console.log(10 +'10'+ 10);
console.log(10 -'10' - 10);
console.log(10 +'10' - 10);

//unary operator
console.log('42'+5);
console.log(+'42'+5);
console.log('---------------')
console.log(-'42'+'5');
console.log('---------------')

let billingAmount = 1000;
console.log(+billingAmount + 100);

let billing = 'test';
console.log(+billing + 100); //NaN

//unary negative operator
console.log(-'42'+5);
console.log(-billingAmount+200);
console.log(-billing+200);
console.log(Number.parseInt(billingAmount)+100);

let salary = "17.88";
console.log(Number.parseFloat(salary) + 100);