
let user = {

    name : 'Pooja',
    age : 36,
    role : 'SDET',
    city : 'Chandigarh',
    salary : 15.55,
    comp : 'LTI',

    travel(){
        console.log('user like travelling');
    },
     reading(){
        console.log('user like reading');
    }
};

console.log(user.salary);
user.reading();

console.log('====================');

let loginPage = {
username: 'pooja',
password : 'Test@1234',
login(){
  let  username = 'Pooja Choudhary';
    console.log('login to page :', this.username); // global variable is accessed by this keywords
    console.log('local variable value :' , username);
    this.titile();
},
logout(){
console.log('logout to page');
},
forgotPwd(){
console.log('forgot password');
},
titile(){
    console.log('page title');
}
};

console.log('***',loginPage.username);
loginPage.login();