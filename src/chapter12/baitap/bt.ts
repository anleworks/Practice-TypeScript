export {};
// Literal Type
type TRole = "student" | "teacher";

class User {
  public name: string;
  private email_: string;
  protected role: TRole;

  constructor(name: string, email: string, role?: TRole) {
    // ?: optinal (Có thể có hoặc không )
    this.name = name;
    this.email_ = email;
    this.role = role ?? "student"; // ?? nếu có arg thì nhận arg nếu không nhận giá trị có định  sau ??
  }

  get email() {
    return this.email_;
  }

  set email(value: string) {
    this.email_ = value;
  }

  getInfo() {
    console.log("Thông tin người dùng");
    console.log("Tên người dùng : ", this.name);
    console.log("Email người dùng: ", this.email_);
    console.log("Vai trò người dùng: ", this.role);
  }
  printUserInfo(user: User) {}
}

// Inheritance
class Teacher extends User {
  course: string[] = [];

  constructor(name: string, email: string) {
    super(name, email, "teacher");
  }

  addCourse(courseName: string): void {
    this.course.push(courseName);
  }

  printUserInfo() {
    console.log(
      `[${this.role}] ${this.name} - Courses Taught: ${this.course.join(", ")}`,
    );
  }
}

class Student extends User {
  enrolledCourse: string[] = [];

  constructor(name: string, email: string) {
    super(name, email, "student");
  }

  enroll(courseName: string): void {
    this.enrolledCourse.push(courseName);
  }

  printUserInfo() {
    console.log(
      `[${this.role}] ${this.name} - Enrolled Courses: ${this.enrolledCourse}`,
    );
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
