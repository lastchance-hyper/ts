"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Engine started");
    }
}
const myCar = new Car("Toyota", "Camry", 2023);
myCar.start();
console.log(`Car details: ${myCar.year} ${myCar.make} ${myCar.model}`);
//# sourceMappingURL=vehicle.js.map