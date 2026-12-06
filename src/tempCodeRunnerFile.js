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
