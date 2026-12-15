"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Enum and Literal Type");
const user = "USER";
const admin = "ADMIN";
const superAdmin = 1;
const otherUser = "ADMIN";
// Enum
var RoleEnum;
(function (RoleEnum) {
    RoleEnum[RoleEnum["USER"] = 0] = "USER";
    RoleEnum[RoleEnum["ADMIN"] = 1] = "ADMIN";
    RoleEnum[RoleEnum["SUPERADMIN"] = 2] = "SUPERADMIN";
})(RoleEnum || (RoleEnum = {}));
const myRole = RoleEnum.ADMIN;
