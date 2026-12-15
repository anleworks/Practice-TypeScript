"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    constructor(name, email, role) {
        // ?: optinal (Có thể có hoặc không )
        this.name = name;
        this.email_ = email;
        this.role = role ?? "student"; // ?? nếu có arg thì nhận arg nếu không nhận giá trị có định  sau ??
    }
    get email() {
        return this.email_;
    }
    set email(value) {
        this.email_ = value;
    }
    getInfo() {
        console.log("Thông tin người dùng");
        console.log("Tên người dùng : ", this.name);
        console.log("Email người dùng: ", this.email_);
        console.log("Vai trò người dùng: ", this.role);
    }
    printUserInfo(user) { }
}
// Inheritance
class Teacher extends User {
    constructor(name, email) {
        super(name, email, "teacher");
        this.course = [];
    }
    addCourse(courseName) {
        this.course.push(courseName);
    }
    printUserInfo() {
        console.log(`[${this.role}] ${this.name} - Courses Taught: ${this.course.join(", ")}`);
    }
}
class Student extends User {
    constructor(name, email) {
        super(name, email, "student");
        this.enrolledCourse = [];
    }
    enroll(courseName) {
        this.enrolledCourse.push(courseName);
    }
    printUserInfo() {
        console.log(`[${this.role}] ${this.name} - Enrolled Courses: ${this.enrolledCourse}`);
    }
}
const myTea = new Teacher("Hanh", "hanh@gmail.col");
myTea.addCourse("Tieng Anh");
myTea.addCourse("Toan");
console.log(myTea);
myTea.printUserInfo();
console.log(`===========================`);
const myStu = new Student("AN", "beteker@gmail.col");
myStu.enroll("Laptrinh C");
myStu.enroll("Laptrinh Java");
console.log(myStu);
myStu.printUserInfo();
