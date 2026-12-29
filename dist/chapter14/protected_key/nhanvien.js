console.log("Nhan vien");
export default class NhanVien {
    set id(value) {
        this._id = value;
    }
    get id() {
        return this._id;
    }
    constructor(name, id, salary) {
        this._id = id;
        this.name = name;
        this.salary = salary;
    }
}
