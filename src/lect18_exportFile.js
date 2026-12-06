
let name = 'Tom';
let flag = true;

function add(a, b) {
    return a + b;
}

function test() {
    console.log('test method');
}

export default function test1() {
    console.log('default function');
}


export { name, flag, add, test };