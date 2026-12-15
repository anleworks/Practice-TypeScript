"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Practice Type Assertions TS");
const btnElement = document.getElementById("myBtn");
const inputElement = document.getElementById("name");
btnElement?.addEventListener("click", () => {
    alert(inputElement.value);
});
