export {};
console.log("Interface vs Implements");

class Person {
  gender: string | undefined;
}

class NhanVien {
  id: number;
  name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }
}

class LapTrinhVien extends NhanVien {
  skill: string;
  constructor(skill: string, name: string, id: number) {
    super(id, name);
    this.skill = skill;
  }
}

const p1 = new LapTrinhVien("typescript", "an", 3);
