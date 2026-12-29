console.log("Generic Interface");
const a = {
    data: "anle",
};
const fetchData = async () => {
    const res = await fetch("http://localhost:8000/blogs");
    const dataAPI = await res.json();
    const result = {
        status: res.status, // lấy status thực tế từ response thay vì gán cứng 200
        data: dataAPI,
    };
    console.log(result);
};
fetchData();
export {};
