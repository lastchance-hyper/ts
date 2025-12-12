interface Vehicle {
    make: string;
    model: string;
    year: number;
    start(): void;
}

class Car implements Vehicle {
    make: string;
    model: string;
    year: number;

    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    start(): void {
        console.log("Engine started");
    }
}

const myCar = new Car("Toyota", "Camry", 2023);
myCar.start();
console.log(`Car details: ${myCar.year} ${myCar.make} ${myCar.model}`);