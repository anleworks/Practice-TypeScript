export {};
console.log("Abstract class");

abstract class Animal {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  abstract makeSound(): void;

  test() {
    console.log("Do a test");
  }
}

class Dog extends Animal {
  makeSound(): void {
    console.log("Con cho keu go go ");
  }
}

const myDog = new Dog("shibun");
myDog.makeSound();
myDog.test();
