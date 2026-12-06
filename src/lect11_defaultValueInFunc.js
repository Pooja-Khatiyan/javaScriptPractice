
function login(username , password, role = 'admin'){
console.log(username,password,role);
}

login('pooja','Test@1234','seller');
login('pooja','Test@1234');

function login1(username , password, role = 'admin', status='active'){
console.log(username,password,role, status);
}
login1('pooja','Test@1234','inactive');// incorrect out as the parameter and argument have one to one mapping
login1('pooja','Test@1234', ' ','inactive'); // can be pass NaN, undefined , null , single space