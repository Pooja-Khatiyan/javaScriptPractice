import {Car,BMW,Audi} from './lect19_cardesign.js'


let bmw = new BMW();
bmw.stop();
bmw.start();
console.log(BMW.wheels);
console.log(bmw.min_spped);


let car = new Car();
car.refuel();
car.start();
console.log(Car.wheels);
console.log(car.getPassword());
car.getEngineData();


let audi = new Audi();
audi.threadSafty();
audi.start();