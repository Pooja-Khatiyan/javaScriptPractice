class Employee {

    //class variable
    name;
    age;
    salary;
    isPerm;


    constructor(name, age, salary, isPerm) {
        this.name = name;
        this.age = age;
        this.salary = salary;
        this.isPerm = isPerm;
    }
    //methods
    study() {
        console.log(`${this.name} is studing here...`);
    }

    studentInfo() {
        console.log(`${this.name} , ${this.age} , ${this.salary} , ${this.isPerm}`);
    }
};

let e = new Employee('Pooja', 36, 14.55, true);
console.log(e.name, e.age, e.salary, e.isPerm);
e.study();
e.studentInfo();

