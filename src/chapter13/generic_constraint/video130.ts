export {};
console.log("Ràng buộc Generic");

function logLength<T extends { length: number }>(value: T): void {
  // Ràng buộc T phải có thuộc tính .length kiểu number
  console.log(value.length);
}

logLength("anle"); // OK: string có .length
logLength([1, 2, 3, 4]); // OK: array có .length
// logLength(2); // Lỗi: number không có .length

/* ************************************************* */
// Ràng buộc với Interface
interface IUser {
  id: number;
  name: string;
}

// T phải có đủ các thuộc tính của IUser (có thể có thêm thuộc tính khác)
function testInterface<T extends IUser>(value: T) {
  console.log(value);
}

testInterface({ id: 1, name: "anle" }); // OK
// testInterface({ name: "an" }); // Lỗi: thiếu thuộc tính id

/* ************************************************* */
// Ràng buộc với Class
class Animal {
  move() {
    console.log("Moving....");
  }
}

class Dog extends Animal {
  bark() {
    console.log("Woof!!");
  }
}

// T phải là Animal hoặc class con kế thừa từ Animal
function testClass<T extends Animal>(value: T) {
  console.log(value);

  // Thu hẹp kiểu (type narrowing) để gọi phương thức riêng của Dog
  if (value instanceof Dog) {
    value.bark();
  }
}

const a = new Dog();
const b = new Animal();
testClass(a); // OK: Dog kế thừa từ Animal
testClass(b); // OK: đúng kiểu Animal

/* ************************************************* */
// Ràng buộc với keyof
// K bắt buộc phải là một trong các tên thuộc tính (key) của obj
function getProperty<T, K extends keyof T>(obj: T, key: K) {
  return obj[key];
}

const user = { name: "an", age: 24 };
getProperty(user, "name"); // OK: "name" là key của user
// getProperty(user, "email"); // Lỗi: "email" không tồn tại trong user
