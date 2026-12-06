let num = [
    [10, 20, 30],
    [9, 12, 23],
    [78, 90, 99],
    [18, 27, 90]
];

console.log(num);
console.log(num[0][2]);
console.log(num[2][2]);
console.log('-------------------')
for (let i = 0; i < num.length; i++) {
    for (let j = 0; j < num[0].length; j++) {
        console.log(num[i][j]);
    }
}

console.log('--------***---------')
for (let i = 0; i < num.length; i++) {
    process.stdout.write('[ ');
    for (let j = 0; j < num[0].length; j++) {
        process.stdout.write(`${num[i][j]} `);
    }
    process.stdout.write(']');
    process.stdout.write('\n');
    //console.log();
}

console.log('--------Jagged Array---------')
let arr = [
    [10, 20],
    [30],
    [40, 50, 89],
    [11, 22, 33, 44]
];

for (let k = 0; k < arr.length; k++) {
    process.stdout.write('[ ');
    for (let l = 0; l < arr[k].length; l++) {
        process.stdout.write(`${arr[k][l]} `);
    }
    process.stdout.write('] \n');
}