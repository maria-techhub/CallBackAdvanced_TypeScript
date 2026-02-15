"use strict";
// Union Types
Object.defineProperty(exports, "__esModule", { value: true });
const showID = (id) => {
    console.log("Your ID is: " + id);
};
showID(11011);
showID("abcxyz");
const eatFruit = (fruit) => { console.log("You ate an " + fruit); };
eatFruit("apple");
eatFruit("orange");
const printResult = (result) => {
    console.log(result ? "Pass" : "Fail");
};
printResult(true);
printResult(false);
const describeBook = (book) => {
    console.log(`The book ${book.title} has ${book.pages} pages.`);
};
describeBook({ title: "ABCXYZ", pages: 100 });
const printTeacherInfo = (teacher) => {
    console.log(`Name: ${teacher.name}, Subject: ${teacher.subject}, ID: ${teacher.id}, Email: ${teacher.email}`);
};
printTeacherInfo({
    name: "Sara",
    subject: "English",
    id: 1100,
    email: "sara@gmail.com",
});
const printCar = (car) => {
    console.log(`Brand: ${car.brand} Year: ${car.year}`);
};
printCar({ brand: "Mercedes", year: 2026 });
// Enums (fixed list of options)
// Exercise 1
var Color;
(function (Color) {
    Color["Red"] = "Red";
    Color["Green"] = "Green";
    Color["Blue"] = "Blue";
})(Color || (Color = {}));
const showColor = (color) => {
    console.log(`You chose ${color}`);
};
showColor(Color.Red);
showColor(Color.Green);
showColor(Color.Blue);
// Exercise 2
var PizzaSize;
(function (PizzaSize) {
    PizzaSize["Small"] = "Small";
    PizzaSize["Medium"] = "Medium";
    PizzaSize["Large"] = "Large";
})(PizzaSize || (PizzaSize = {}));
const orderPizza = (size) => {
    console.log(`You ordered a ${size} pizza.`);
};
orderPizza(PizzaSize.Small);
orderPizza(PizzaSize.Large);
// Exercise 3
var Role;
(function (Role) {
    Role["Admin"] = "Admin";
    Role["User"] = "User";
    Role["Guest"] = "Guest";
})(Role || (Role = {}));
const printRole = (role) => {
    switch (role) {
        case Role.Admin:
            console.log("You have full access");
            break;
        case Role.User:
            console.log("You have limited access");
            break;
        case Role.Guest:
            console.log("You have guest access");
            break;
    }
};
printRole(Role.Admin);
printRole(Role.User);
printRole(Role.Guest);
// Generics
// Exercise 1
const wrapInArray = (input) => {
    return [input];
};
console.log(wrapInArray("abc")); // ["cat"]
console.log(wrapInArray(123));
// Exercise 2
const firstItem = (input) => {
    return input[0];
};
console.log(firstItem(["a", "b", "c"]));
// Exercise 3
const reverseArray = (input1, input2) => {
    return [input2, input1];
};
console.log(reverseArray("hello", "world")); // ["cat"]
//# sourceMappingURL=app.js.map