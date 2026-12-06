//Infinite chaining
function login(){
    console.log('login');
    search();
}

function search(){
    console.log('search');
    addToCart();
}

function addToCart(){
    console.log('add to cart');
    //login();
}

login();

//recursive function

function billing(){
    console.log('billing');
    let x = 10 ;
    let y = 20 ;
    let z = x+ y;
    console.log(z);
    billing();
}

billing();

function factorial(n){
 if(n <=1) return 1;
return n * factorial(n-1);

}
console.log(factorial (5));