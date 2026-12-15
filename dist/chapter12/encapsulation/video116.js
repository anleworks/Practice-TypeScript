"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Tính đóng gói ");
class Cat {
    //setter
    set age(value) {
        this.age_ = value;
    }
    //getter
    get age() {
        return this.age_;
    }
    constructor(name, age) {
        this.name = name;
        this.age_ = age;
    }
    makeSound() {
        console.log("Meow meow ....");
    }
}
const myCat = new Cat("Lion", 3);
const a = myCat.age; // get
myCat.age = 5; //set
