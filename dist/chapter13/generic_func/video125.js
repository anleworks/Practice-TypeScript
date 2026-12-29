console.log("Generic Function");
function testNumber(value) {
    return value;
}
function testString(value) {
    return value;
}
function testGeneric(value) {
    return value;
}
const a = testGeneric("vuavanhdai");
const b = testGeneric(112);
function getFirstElementInArray(arr) {
    return arr[0]; // tra ve phan tu dau tien cua mang
}
//Arrrow function
const getFirstElementInArray2 = (arr) => {
    return arr[0]; // tra ve phan tu dau tien cua mang
};
const arr1 = getFirstElementInArray([1, 2, 3, 4]);
const arr2 = getFirstElementInArray(["a", "b", "c"]);
export {};
