const sum = (a: number, b: number) => {
  return a + b;
};
const minus = (a: number, b: number) => {
  return a - b;
};

export { sum, minus }; // Cách 1

// Cách 2

export const dive = (a: number, b: number) => {
  const max = Math.max(a, b);
  const min = Math.min(a, b);

  if (min === 0) {
    throw new Error("Không thể chia cho 0");
  }

  return max / min;
};
