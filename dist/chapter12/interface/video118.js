"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Interface vs Implements");
class Person {
}
class NhanVien {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
}
class LapTrinhVien extends NhanVien {
    constructor(skill, name, id) {
        super(id, name);
        this.skill = skill;
    }
}
const p1 = new LapTrinhVien("typescript", "an", 3);
