let myPromise = new Promise((resolve, reject) => {
    let success = false;
    if (success) {
        console.log('Task Completed - 200 OK');
    } else {
        console.log('Task Failed - 500');
    }
});

//in case of resolve
myPromise.then((result) => {
    console.log(result);
}).catch((error) => {
    console.log(error);
});

console.log("============");
//real example with async operation : setTimeout : 3000ms
let dataPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('data is received from server');
        //  reject('data is rejected from server');
    }, 3000);
});

dataPromise.then((result) => {
    console.log(result);
}).catch((error) => {
    console.log(error);
});


function fetchUser() {
    return new Promise((resolve, reject) => {
        let flag = false;
        if (flag) {
            setTimeout(() => {
                let user = {
                    name: 'Pooja',
                    role: 'QA'
                };
                resolve(user);
            }, 3000);
        } else {
            setTimeout(() => {
                reject('User data is not found');
            }, 2000);
        }
    });
};

fetchUser().then((result) => {
    console.log(result);
}).catch((error) => {
    console.log(error);
}).finally(() => {
    console.log('Disconnected with database');
});


//Promise Chaining

let p1 = new Promise((resolve, reject) => {
    resolve(5);
});

p1.then((n)=> n *2 )
     .then((n)=> n*4)
       .then((result)=>{
        console.log(result);
       });