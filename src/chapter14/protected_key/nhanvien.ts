console.log("Nhan vien");

export default class NhanVien {
  public name: string;
  private _id: number;
  protected salary: number;

  public set id(value: number) {
    this._id = value;
  }

  public get id(): number {
    return this._id;
  }
  constructor(name: string, id: number, salary: number) {
    this._id = id;
    this.name = name;
    this.salary = salary;
  }
}
