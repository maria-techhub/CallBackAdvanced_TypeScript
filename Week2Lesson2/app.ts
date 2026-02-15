// Union Types

// Exercise 1
type IDType = number | string;

const showID = (id: IDType) => {
    console.log("Your ID is: " + id);
};

showID(11011);
showID("abcxyz");

// Exercise 2
type Fruit = "apple" | "banana" | "orange";
const eatFruit = (fruit: Fruit) => { console.log("You ate an " + fruit) };
eatFruit("apple");
eatFruit("orange");

// Exercise 3

type Result = true | false;
const printResult = (result: Result) =>
{
    console.log(result ? "Pass" : "Fail");
};
printResult(true);
printResult(false);

// Interfaces and Type Aliases

// Exercise 1

interface Book {
    title: string;
    pages: number;
}

const describeBook = (book: Book)=> {
    console.log(`The book ${book.title} has ${book.pages} pages.`);
};

describeBook({ title: "ABCXYZ", pages: 100 });

// Exercise 2

interface Teacher {
    name: string;
    subject: string;
}

interface Employee {
    id: number;
    email: string;
}

type SchoolTeacher = Teacher & Employee;

const printTeacherInfo = (teacher: SchoolTeacher)=> {
    console.log(
        `Name: ${teacher.name}, Subject: ${teacher.subject}, ID: ${teacher.id}, Email: ${teacher.email}`
    );
};

printTeacherInfo({
    name: "Sara",
    subject: "English",
    id: 1100,
    email: "sara@gmail.com",
});

// Exercise 3

interface Car {
    brand: string;
    year: number;
}

const printCar = (car: Car)=> {
    console.log(`Brand: ${car.brand} Year: ${car.year}`);
};

printCar({ brand: "Mercedes", year: 2026 });

// Enums (fixed list of options)

// Exercise 1

enum Color {
    Red = "Red",
    Green = "Green",
    Blue = "Blue",
}

const showColor = (color: Color)=> {
    console.log(`You chose ${color}`);
};

showColor(Color.Red);
showColor(Color.Green);
showColor(Color.Blue);

// Exercise 2
enum PizzaSize {
    Small = "Small",
    Medium = "Medium",
    Large = "Large",
}

const orderPizza = (size: PizzaSize) => {
    console.log(`You ordered a ${size} pizza.`);
};

orderPizza(PizzaSize.Small);
orderPizza(PizzaSize.Large);

// Exercise 3

enum Role {
    Admin = "Admin",
    User = "User",
    Guest = "Guest",
}

const printRole = (role: Role)=> {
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

const wrapInArray = <T>(input: T): T[] => {
    return [input];
};

console.log(wrapInArray("abc")); // ["cat"]
console.log(wrapInArray(123)); 

// Exercise 2

const firstItem = <T>(input: T[]): T | undefined => {
    return input[0];
};

console.log(firstItem(["a", "b", "c"]));


// Exercise 3

const reverseArray = <T>(input1: T, input2: T): T[] => {
    return [input2,input1];
};

console.log(reverseArray("hello", "world")); // ["cat"]
