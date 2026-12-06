class Car {
    static wheels = 4;
    min_speed = 100;
    #password = 1234;

    getPassword() {
        return this.#password;
    }

    #carBattery() {
        console.log('Car- Battery');
    }

    getCarBatteryInfo() {
        this.#carBattery();
    }

    start() {
        console.log('Car --- Start');
        // console.log(this.#password);
    }

    refuel() {
        console.log('Car --- Refuel');
    }

    stop() {
        console.log('Car --- Stop');
    }
}

let car = new Car();
console.log(car.min_speed);
console.log(Car.wheels);
car.start();
console.log(car.getPassword());
car.getCarBatteryInfo();




class BMW extends Car {

    static wheels = 5;
    min_spped = 120;

    start() {
        console.log('BMW --- Start');
    }

    autoParking() {
        console.log('BMW --- Auto Parking');
    }
};

class Audi extends Car {

    threadSafty() {
        console.log('Audi--- thread safety.....');
    }
}

export { Car, Audi, BMW }

// let bmw = new BMW();
// bmw.stop();
// bmw.start();

// let bmw1 = new Car();
// bmw1.refuel();
// bmw1.start();

// let audi = new Audi();
// audi.threadSafty();
// audi.start();
