export {};
console.log("Tính đóng gói ");

class Cat {
  public name: string;
  private age_: number;

  //setter
  set age(value: number) {
    this.age_ = value;
  }
  //getter
  get age() {
    return this.age_;
  }

  constructor(name: string, age: number) {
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
