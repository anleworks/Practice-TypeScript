export {};
console.log("Polymorsphism");

interface IAnimal {
  makeSound(): void;
}

class Dog implements IAnimal {
  makeSound(): void {
    console.log("Con cho keu go go ");
  }
}

class Cat implements IAnimal {
  makeSound(): void {
    console.log("Conmeo keu meo meo ");
  }
}

class Pig implements IAnimal {
  makeSound(): void {
    console.log("Con lon kei un in ");
  }
}

const myDog = new Dog();
const myCat = new Cat();
const myPig = new Pig();
const myArr: string[] = ["a", "b", "c"];
const myArr2: number[] = [1, 2, 3];
const myZoo: IAnimal[] = [myDog, myCat, myPig];

myZoo.forEach((animal, index) => {
  animal.makeSound();
});
