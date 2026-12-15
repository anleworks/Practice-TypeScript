export {};
console.log("Video 113 Field and Methods");

class SinhVien {
  // Field : Thuộc tính
  name: string | undefined;
  id: number | undefined;

  // Method : Hành vi
  sleep() {
    console.log("Đi ngủ ", this.name);
  }
}

//Object (Clone => Chi tiết)

const sv1 = new SinhVien();
sv1.name = "An";
sv1.id = 1;
console.log(sv1);
sv1.sleep();
console.log("===========================");

const sv2 = new SinhVien();
sv2.name = "Upin";
sv2.id = 2;
console.log(sv2);
sv2.sleep();
