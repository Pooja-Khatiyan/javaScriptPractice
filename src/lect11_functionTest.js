function search(){
    console.log('search1');
}
function search(){
    console.log('search2');
}

function search(productname , price){
    console.log('search1',productname,price);
}

function search(){
    console.log('duplicate');
}
//search();
search('imac', 100, 800); //omitt the extra value
//no concept of methodoverloading as it is the concept of object oriented programing and it is compile tym 
//polymorphism and no such concept is presen in the js.