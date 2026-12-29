// import, export => Module (giúp tách file và tái sử dụng code)

const name = "anle";

// Nếu KHÔNG export: sum chỉ dùng được trong file này (video134).
// Khi ĐÃ export: file khác (ví dụ file test) có thể import để dùng.
const sum = (a: number, b: number) => {
  return a + b;
};

// Named Export: xuất đích danh hàm sum và biến name ra ngoài
export { sum, name };
