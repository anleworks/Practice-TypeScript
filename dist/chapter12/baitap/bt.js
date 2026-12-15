"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Abstract Class (Lớp trừu tượng)
class User {
    constructor(name, email, role) {
        // ?: Optinal (Có thể có dữ liệu hoặc không)
        this.name = name;
        this.email_ = email;
        this.role = role ?? "student"; // Nếu có dữ liệu thì nhận để gán vào giá trị . Nếu không sẽ nhận giá trị mặc định là "student"
    }
    get email() {
        return this.email_;
    }
    set email(value) {
        this.email_ = value;
    }
    getInfo() {
        console.log("Thông tin người dùng");
        console.log("Tên người dùng:", this.name);
        console.log("Email người dùng:", this.email_);
        console.log("Vai trò người dùng:", this.role);
    }
}
// Inheritance (Kế thừa)
class Teacher extends User {
    constructor(name, email) {
        super(name, email, "teacher");
        this.courses = [];
    }
    addCourse(courseName) {
        this.courses.push(courseName);
    }
    printUserInfo() {
        console.log(`[${this.role}] ${this.name} - Courses Taught: ${this.courses.join(", ")}`);
    }
}
class Student extends User {
    constructor(name, email) {
        super(name, email, "student");
        this.enrolledCourses = [];
    }
    enroll(courseName) {
        this.enrolledCourses.push(courseName);
    }
    printUserInfo() {
        console.log(`[${this.role}] ${this.name} - Enrolled Courses: ${this.enrolledCourses.join(", ")}`);
    }
}
// Polymorphism (Tính đa hình)
function showUserInfo(user) {
    user.printUserInfo();
}
const myTea = new Teacher("Hanh", "hanh@gmail.com");
myTea.addCourse("Tieng Anh");
myTea.addCourse("Toan");
console.log(myTea);
showUserInfo(myTea);
console.log("===========================");
const myStu = new Student("AN", "beteker@gmail.com");
myStu.enroll("Laptrinh C");
myStu.enroll("Laptrinh Java");
console.log(myStu);
showUserInfo(myStu);
