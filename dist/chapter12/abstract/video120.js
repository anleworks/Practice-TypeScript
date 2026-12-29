console.log("Abstract class");
class Animal {
    constructor(name) {
        this.name = name;
    }
    test() {
        console.log("Do a test");
    }
}
class Dog extends Animal {
    makeSound() {
        console.log("Con cho keu go go ");
    }
}
const myDog = new Dog("shibun");
myDog.makeSound();
myDog.test();
export {};
