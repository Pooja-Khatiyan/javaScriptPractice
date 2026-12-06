let cart = function addToCart(){
    console.log('add to cart');
    return 10; 
}

let cart1 = function addToCart1(productname){
    console.log('add to cart 1', productname);
    return true; 
}

let x = cart();
//addToCart();
console.log(x);

let c = cart1('imac');
console.log(c); // now we will get the true value
console.log(cart.name);
console.log('*****', cart1.length);

let hi = function hello(){
    console.log('hello g');
}
hi();
console.log(hi.name);