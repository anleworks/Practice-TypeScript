export {};
console.log("Type Variable Generics");

function merge<T, U>(a: T, b: U) {
  return [a, b];
}

const a = merge<string, number>("an", 24);
const b = merge<string, string>("BrSE", "Senior");
const c = merge<boolean, string>(true, "Right");

console.log(a);
