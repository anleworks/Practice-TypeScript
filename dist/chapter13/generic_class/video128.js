console.log("Generic Class ");
// Class với kiểu dữ liệu cố định cho thuộc tính
class NumberBox {
    constructor(content) {
        this.content = content;
    }
}
class StringBox {
    constructor(content) {
        this.content = content;
    }
}
// Generic class: truyền kiểu dữ liệu linh hoạt qua tham số kiểu <T>
class MagicBox {
    constructor(content) {
        this.content = content;
    }
}
const a = new MagicBox(123);
const b = new MagicBox("Hello ");
export {};
