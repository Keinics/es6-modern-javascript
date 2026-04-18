let name = "Justin Laroga";
let age = 20;
const school = "UDD";

const greet = () => {
    console.log("Hello!");
};

const add = (a, b) => a + b;

console.log(`My name is ${name} and I am ${age} years old.`);
console.log(`I study at ${school}.`);

const student = {
    fullname: "Justin Laroga",
    course: "IT"
};

const { fullname, course } = student;
console.log(`Student: ${fullname} - ${course}`);

const numbers1 = [1, 2, 3];
const numbers2 = [4, 5, 6];
const allNumbers = [...numbers1, ...numbers2];
console.log(allNumbers);

const info1 = { city: "Dagupan" };
const info2 = { country: "Philippines" };
const info = { ...info1, ...info2 };
console.log(info);

const multiply = (x = 1, y = 1) => x * y;

console.log(add(5, 3));
console.log(multiply(4, 2));
console.log(multiply());

greet();