export {};

// Literal Type
type TRole = "student" | "teacher";

// Abstract Class (Lớp trừu tượng)
abstract class User {
  public name: string;
  private email_: string;
  protected role: TRole;

  constructor(name: string, email: string, role?: TRole) {
    // ?: Optinal (Có thể có dữ liệu hoặc không)
    this.name = name;
    this.email_ = email;
    this.role = role ?? "student"; // Nếu có dữ liệu thì nhận để gán vào giá trị . Nếu không sẽ nhận giá trị mặc định là "student"
  }

  get email(): string {
    return this.email_;
  }

  set email(value: string) {
    this.email_ = value;
  }

  getInfo(): void {
    console.log("Thông tin người dùng");
    console.log("Tên người dùng:", this.name);
    console.log("Email người dùng:", this.email_);
    console.log("Vai trò người dùng:", this.role);
  }

  // Phương thức trừu tượng bắt buộc lớp con phải ghi đè (Override)
  abstract printUserInfo(): void;
}

// Inheritance (Kế thừa)
class Teacher extends User {
  courses: string[] = [];

  constructor(name: string, email: string) {
    super(name, email, "teacher");
  }

  addCourse(courseName: string): void {
    this.courses.push(courseName);
  }

  printUserInfo(): void {
    console.log(
      `[${this.role}] ${this.name} - Courses Taught: ${this.courses.join(", ")}`,
    );
  }
}

class Student extends User {
  enrolledCourses: string[] = [];

  constructor(name: string, email: string) {
    super(name, email, "student");
  }

  enroll(courseName: string): void {
    this.enrolledCourses.push(courseName);
  }

  printUserInfo(): void {
    console.log(
      `[${this.role}] ${this.name} - Enrolled Courses: ${this.enrolledCourses.join(", ")}`,
    );
  }
}

// Polymorphism (Tính đa hình)
function showUserInfo(user: User): void {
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
