//Promise.all()

let p1 = Promise.resolve('Task 1 Completed');
let p2 = Promise.resolve('Task 2 Completed');
let p3 = Promise.resolve('Task 3 Completed');

Promise.all([p1, p2, p3])
    .then((result) => {
        console.log(result);
    });

let p11 = new Promise((resolve, reject) => {
    let flag = true;
    if (flag) {
        setTimeout(() => {
            resolve('display logo on the page');
        }, 1000);
    } else {
        reject('logo is not displayed');
    }
});

let p12 = new Promise((resolve, reject) => {
    let flag = true;
    if (flag) {
        setTimeout(() => {
            resolve('load the login form');
        }, 2000);
    } else {
        reject('login form is not loaded');
    }
})

let p13 = new Promise((resolve, reject) => {
    let flag = true;
    if (flag) {
        setTimeout(() => {
            resolve('load the footer of the page');
        }, 2000);
    } else {
        reject('footer is not loaded');
    }
})

Promise.all([p11, p12, p13])
    .then((result) => {
        console.log(result);
    });

//if any is rejected

let c11 = new Promise((resolve, reject) => {
    let flag = true;
    if (flag) {
        setTimeout(() => {
            resolve('display logo on the page');
        }, 1000);
    } else {
        reject('logo is not displayed');
    }
});

let c12 = new Promise((resolve, reject) => {
    let flag = true;
    if (flag) {
        setTimeout(() => {
            resolve('load the login form');
        }, 3000);
    } else {
        reject('login form is not loaded');
    }
})

let c13 = new Promise((resolve, reject) => {
    let flag = false;
    if (flag) {
        setTimeout(() => {
            resolve('load the footer of the page');
        }, 2000);
    } else {
        reject('footer is not loaded');
    }
})

Promise.all([c11, c12, c13])
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });



// race(): return the promise which finish first

let t1 = new Promise((resolve, reject) => {
    let flag = false;
    if (flag) {
        setTimeout(() => {
            resolve('display logo on the page');
        }, 1000);
    } else {
        reject('logo is not displayed');
    }
});

let t2 = new Promise((resolve, reject) => {
    let flag = true;
    if (flag) {
        setTimeout(() => {
            resolve('load the login form');
        }, 2000);
    } else {
        reject('login form is not loaded');
    }
})

let t3 = new Promise((resolve, reject) => {
    let flag = true;
    if (flag) {
        setTimeout(() => {
            resolve('load the footer of the page');
        }, 3000);
    } else {
        reject('footer is not loaded');
    }
})

Promise.race([t1, t2, t3])
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });


//3. allSettled()

let a1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('open the browser');
    }, 1000);
});

let a2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('launch the application');
    }, 2000);
});

let a3 = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject('buy the product');
    }, 3000);
});

Promise.allSettled([a1, a2, a3])
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });


//any  : resolved 1st
let x1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject('open the browser');
    }, 1000);
});

let x2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject('launch the application');
    }, 2000);
});

let x3 = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject('buy the product');
    }, 5000);
});

Promise.any([x1, x2, x3])
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });
