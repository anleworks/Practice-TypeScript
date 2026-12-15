export {};
console.log("Inheritance ");

class Parent {
  gold: number | undefined;
  money: number | undefined;

  aHouse() {
    console.log("Share a house from parent");
  }
}

class Child extends Parent {
  name: string | undefined;

  aHouse() {
    super.aHouse();
    console.log("Share a house from child");
  }
}

const kid1 = new Child();
kid1.aHouse();

// 1 . Cha - Con
// Animal - Dog
// Person - Student
