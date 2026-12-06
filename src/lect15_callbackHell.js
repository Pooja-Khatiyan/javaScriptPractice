setTimeout(() => {
    console.log('hello')
}, 3000);

setTimeout((name) => {
    console.log("my name is", name);
}, 3000, 'pooja');

setTimeout((...name) => {
    console.log("QA team members are :", ...name);
}, 3000, 'pooja', 'loveleen', 'anshul', 'akansha');

setTimeout((name, age) => {
    console.log(`the age of ${name} is ${age}`);
}, 3000, 'suman', 30);

//coffee machine example
//1.start the machine- 5 sec
//2. grind the beans - 3 sec
//3. boil water - 4 sec
//4.brew coffee - 3 sec
//5.pour into cup - 2 sec


function startMachine(callback) {
    setTimeout(() => {
        console.log("start the machine");
        callback();
    }, 5000);
}

function grindBrean(callback) {
    setTimeout(() => {
        console.log("Grinding the beans");
        callback();
    }, 3000);
}

function boilWater(callback) {
    setTimeout(() => {
        console.log("boiling the water");
        callback();
    }, 4000);
}

function brewCoffee(callback) {
    setTimeout(() => {
        console.log("brew coffee");
        callback();
    }, 3000);
}

function pourCoffee(callback) {
    setTimeout(() => {
        console.log("pouring coffee into cup");
        callback();
    }, 2000);
}

function stopMachine(callback) {
    setTimeout(() => {
        console.log("stop the machine");
        callback();
    }, 2100);
}

// startMachine(() => {
//     grindBrean(() => {
//         boilWater(() => {
//             brewCoffee(() => {
//                 pourCoffee(() => {
//                     console.log("coffee is ready!");
//                 });
//             });
//         });
//     });
// });
console.log("===================================");

// startMachine(() => {
//     stopMachine(() => {
//         console.log("machine is off now...");
//     })
// });



startMachine(() => {
    pourCoffee(() => {
        stopMachine(() => {

        });
    });
});





