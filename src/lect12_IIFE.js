//function without name : execute immediately
//functions without the function name are called the annonymous function
// without this -> () the function is not invoke
// can define : 
//1. DB connection
//2. Read TC from the excel / csv
//3. start the server

(function () {
   console.log('IIFE');
})();

(function (browerName) {
   console.log(browerName);
})('chrome');