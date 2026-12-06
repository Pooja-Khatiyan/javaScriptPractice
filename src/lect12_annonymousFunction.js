//doesn't have any name 
// can't write with the function expression

let world = function(){
    console.log('hello world');
}
world();

let x = function(){
    console.log('hello');
    return 'hi';
}

let y = x();
console.log(x);// not corrcet way when return is present
console.log(y);

console.log('---------------------------------');
/**
 * 
 * @param {string} browserName 
 */
let initDriver = function(browserName){

    switch(browserName.trim().toLowerCase()){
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
            console.log('please pass the correct browser :', browserName );
            return false;
    }

}

let isInit = initDriver('FIREFOX');
if(isInit === 'chrome'){
    console.log('enter the https://www.google.com');
}