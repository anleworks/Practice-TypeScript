export {};

console.log("Generics Type ");

// Bình thường định nghĩa type cho arr
type MyArrString = string[];
type MyArrNumber = number[];
// Generics type cho arr thay cho kiểu cố định (dùng tham số kiểu <T> thay cho kiểu cố định)
type MyArr<T> = T[];

type Wrapper<T> = {
  data: T;
};

const a: MyArr<number> = [0, 1, 2, 3, 4];
const b: MyArr<string> = ["a", "b", "c", "d"];

const c: Wrapper<number> = {
  data: 123,
};

const d: Wrapper<string> = {
  data: "abc",
};
