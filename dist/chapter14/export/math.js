const sum = (a, b) => {
    return a + b;
};
const minus = (a, b) => {
    return a - b;
};
export { sum, minus }; // Cách 1
// Cách 2
export const dive = (a, b) => {
    const max = Math.max(a, b);
    const min = Math.min(a, b);
    if (min === 0) {
        throw new Error("Không thể chia cho 0");
    }
    return max / min;
};
