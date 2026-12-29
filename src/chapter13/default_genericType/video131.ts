export {};

console.log("Default generic type");

// Nếu không truyền kiểu cho T, TypeScript sẽ mặc định dùng string
function printValue<T = string>(value: T) {
  return value;
}

const a = printValue("anle"); // OK: tự suy luận T là string
const a2 = printValue(123); // OK: nếu truyền giá trị khác, T tự suy luận theo giá trị đó (number)

// Interface với kiểu mặc định là string hoặc number
interface ITest<T = string | number> {
  data: T;
}

// Không truyền kiểu -> dùng mặc định (string | number)
const b: ITest = {
  data: 123, // OK
};

// Có truyền kiểu -> ghi đè kiểu mặc định thành boolean
const c: ITest<boolean> = {
  data: true, // OK
};
