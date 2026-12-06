async function hello() {
    return 'hello world';
}

hello().then((result) => console.log(result));

function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('user Data');
        }, 1000);
    });
}

async function getData() {
    console.log('fetching the user data');
    let result = await fetchData();
    console.log(result);
    console.log('fetching data completed');
}

getData();

//coffee example

function startMachine() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('start the machine');
            resolve();
        }, 2000)
    })
}

function grindBean() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Grinding the beans');
            resolve();
        }, 4000)
    })
}

function boilWater() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('boiling the water');
            resolve();
        }, 1000)
    })
}


function brewCoffee() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('brew the coffee');
            resolve();
        }, 3000)
    })
}

function pourCoffee() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('pouring the coffee');
            resolve();
        }, 1000)
    })
}

async function makeCoffee() {
    await startMachine();
    await grindBean();
    await boilWater();
    await brewCoffee();
    await pourCoffee();
    console.log('take your coffee...');
}

makeCoffee();


function waitforElement(locator, timeout) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let isEleFound = true;
            if (isEleFound) {
                let WebElement = `driver.findElement(${locator})`;
                resolve(WebElement);
            } else {
                reject(null);
            }
        }, timeout)
    })
}

function clickElement(element) {
    console.log(`clicking on the element : ${element}`);
}

waitforElement('#inputBtn', 1000)
    .then(element => clickElement(element))
    .catch(error => console.log('element is not found....', error));