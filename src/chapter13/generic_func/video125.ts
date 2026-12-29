export {};
console.log("Generic Function");

function testNumber(value: number) {
  return value;
}

function testString(value: string) {
  return value;
}

function testGeneric<T>(value: T) {
  return value;
}

const a = testGeneric<string>("vuavanhdai");
const b = testGeneric<number>(112);

function getFirstElementInArray<T>(arr: T[]) {
  return arr[0]; // tra ve phan tu dau tien cua mang
}
//Arrrow function

const getFirstElementInArray2 = <T>(arr: T[]) => {
  return arr[0]; // tra ve phan tu dau tien cua mang
};
const arr1 = getFirstElementInArray<number>([1, 2, 3, 4]);
const arr2 = getFirstElementInArray<string>(["a", "b", "c"]);
