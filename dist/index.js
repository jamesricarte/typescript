"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Basic types
let sales = 123_456_789;
let course = "Typescript";
let is_published = false;
let level;
function render(document) {
    console.log(document);
}
// Arrays
let number = [1, 2, 3];
// Tupples
let user = [1, "James"];
// Enums
var Size;
(function (Size) {
    Size[Size["Small"] = 1] = "Small";
    Size[Size["Medium"] = 2] = "Medium";
    Size[Size["Large"] = 3] = "Large";
})(Size || (Size = {}));
let mySize = Size.Medium;
console.log(mySize);
// Functions
function calculateTax(income, taxYear = 2022) {
    if (taxYear < 2022)
        return income * 1.2;
    return income * 1.3;
}
calculateTax(10_000);
// Objects
let staff;
staff = {
    id: 1,
    name: "Jomar",
    age: 30,
};
staff = [];
let employee = { id: 1, name: "James", retire: (date) => console.log(date) };
let newEmployee = {
    id: 1,
    name: "James",
    retire: (date) => console.log(date),
};
// Union types
function kgToLbs(weight) {
    // Narrowing
    if (typeof weight === "number")
        return weight * 2.2;
    else
        return parseInt(weight) * 2.2;
}
kgToLbs(10);
kgToLbs("10");
// Intersection types
let weight;
let textBox = {
    drag: () => { },
    resize: () => { },
};
let quantity = 100;
let metric = "cm";
// Nullable Types
function greet(name) {
    if (name)
        console.log(name.toUpperCase());
    else
        console.log("Hola!");
}
greet(null);
function getCustomer(id) {
    return id === 0 ? null : { birthday: new Date() };
}
let customer = getCustomer(0);
// Optional property access operator
console.log(customer?.birthday?.getFullYear());
// Optional element access operator
// customers?.[0]
// Optional call operator
let log = null;
log?.("a");
//# sourceMappingURL=index.js.map