"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Inheritance ");
class Parent {
    aHouse() {
        console.log("Share a house from parent");
    }
}
class Child extends Parent {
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
