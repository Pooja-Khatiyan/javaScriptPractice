function startMachine() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Machine started!');
            resolve();
        }, 3000);
    });
}

function grindBean() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('grind the beans');
            resolve();
        }, 3000);
    });
}


function boilWater() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('boil the water');
            resolve();
        }, 2000);
    });
}


function brewCoffee() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('brewing the coffee');
            resolve();
        }, 3000);
    });
}


function pourCoffee() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('pouring coffee into cup');
            resolve();
        }, 1000);
    });
}

startMachine().then(()=> grindBean())
                 .then(()=>boilWater())
                    .then(()=>brewCoffee())
                      .then(()=>pourCoffee())
                        .then(()=>console.log('coffee is ready'))
                           .finally(()=>console.log('enjoy coffee'));