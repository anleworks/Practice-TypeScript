"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Constructor");
class Person {
    // Constructor - Hàm tạo
    constructor(namePara, agePara) {
        // Có thử truyền tham số hoặc không
        this.name = namePara ?? "Unknow"; // Không có tham số => Lấy Unknow
        this.age = agePara ?? 0; // Không có tham số  =? Lấy 0
    }
}
const p1 = new Person("An", 24);
console.log("My name is :", p1.name, "and my age is : ", p1.age);
const p2 = new Person();
console.log("My name is :", p2.name, "and my age is : ", p2.age);
