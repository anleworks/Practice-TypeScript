export {};

console.log("Access modifier Introduction");

class Animal {
  //field
  public name: string;
  private id: number;
  constructor(name: string, id: number) {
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
