"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Access modifier Introduction");
class Animal {
    constructor(name, id) {
        this.name = name;
        this.id = id;
    }
    //methods
    makeSound() {
        console.log("Ride superCar like SuperStar with id = ", this.id);
    }
}
const myDog = new Animal("Dog", 1);
console.log("animal name = ", myDog.name, "and id = ");
myDog.makeSound();
