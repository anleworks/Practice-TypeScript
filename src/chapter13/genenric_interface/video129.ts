export {};

console.log("Generic Interface");

// Interface với kiểu dữ liệu cố định cho thuộc tính
interface IDataString {
  data: string;
}

interface IDataNumber {
  data: number;
}

// Generic interface: truyền kiểu dữ liệu linh hoạt qua tham số kiểu <T>
interface IData<T> {
  data: T;
}

const a: IData<string> = {
  data: "anle",
};

// Ví dụ thực tế về gọi API
interface IAPIResponse<T> {
  status: number;
  data: T;
}

interface IBlog {
  number_id: number;
  title: string;
  author: string;
}

const fetchData = async () => {
  const res = await fetch("http://localhost:8000/blogs");
  const dataAPI: IBlog[] = await res.json();

  const result: IAPIResponse<IBlog[]> = {
    status: res.status, // lấy status thực tế từ response thay vì gán cứng 200
    data: dataAPI,
  };
  console.log(result);
};
fetchData();
