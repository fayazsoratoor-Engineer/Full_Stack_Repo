fruits=["Apple","banana","mango","chiku"]


console.log(fruits);


let [first,second,third,fru]=fruits;
console.log(first);

let num=[10, 20, 30, 40];
let[a,,c]=num
console.log(a);

let numbers = [10];

let [d, b = 20] = numbers;

console.log(d);
console.log(b);

console.log(numbers);
// Array ನಲ್ಲಿ Position ಮುಖ್ಯ.

// Object ನಲ್ಲಿ Property Name ಮುಖ್ಯ.
let student = {
    name: "Fayaz",
    age: 22,
    branch: "CSE"
};

let { name, branch } = student;

console.log(name);
// console.log(age);
console.log(branch);


let numbers1 = [10, 20, 30];

let numbers2 = [...numbers1, ...numbers];

console.log(numbers2);



let students= {
    name: "Fayaz",
    age: 22
};

let newStudent = { ...student };

console.log(newStudent);


let student2 = {
    name: "Fayaz",
    age: 22,
    city: "Hubballi"
};

let updatedStudent = {
    ...student,
    city: "Yaraguppi"
};

console.log(updatedStudent);