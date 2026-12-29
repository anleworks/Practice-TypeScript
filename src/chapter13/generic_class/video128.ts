export {};

console.log("Generic Class ");
// Class với kiểu dữ liệu cố định cho thuộc tính
class NumberBox {
  content: number;

  constructor(content: number) {
    this.content = content;
  }
}

class StringBox {
  content: string;

  constructor(content: string) {
    this.content = content;
  }
}

// Generic class: truyền kiểu dữ liệu linh hoạt qua tham số kiểu <T>
class MagicBox<T> {
  content: T;

  constructor(content: T) {
    this.content = content;
  }
}

const a = new MagicBox<number>(123);
const b = new MagicBox<string>("Hello ");
