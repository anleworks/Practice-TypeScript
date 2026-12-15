"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Polymorsphism");
class Dog {
    makeSound() {
        console.log("Con cho keu go go ");
    }
}
class Cat {
    makeSound() {
        console.log("Conmeo keu meo meo ");
    }
}
class Pig {
    makeSound() {
        console.log("Con lon kei un in ");
    }
}
const myDog = new Dog();
const myCat = new Cat();
const myPig = new Pig();
const myArr = ["a", "b", "c"];
const myArr2 = [1, 2, 3];
const myZoo = [myDog, myCat, myPig];
myZoo.forEach((animal, index) => {
    animal.makeSound();
});
