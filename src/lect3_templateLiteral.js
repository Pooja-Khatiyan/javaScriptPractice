//back tick 
let para = `i like javascript
                 it is simple
                       interesting
                          can't resist from coding`; 
console.log(para);
// i love 'javascript' coding : to print as it we have to use the \ slash before ' to make it simple we can use the 
//template literal
console.log(`i love 'javascript' coding`);
console.log(`i love "javascript" coding`);

let productName = 'imac';
let price = 10002.33;
console.log(`the search product is ${productName} and price is ${price}`);


//example from xpath
let playerName='virat kholi';
console.log(`//button[text()='${playerName}']`);
console.log(`//button[text()="${playerName}"]`);

//for addition
let x= 10;
let y = 200;
console.log(`the sum of x and y is ${x+y}`);

//for credential 
let emailId ='qatest@yopmail.com'; 
let password ='Test@1234';
console.log(`the credential of the user is :
              emailId : ${emailId}
              password : ${password}`);

            console.log('--------------------');
console.log(emailId,password);