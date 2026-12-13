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

// let { name, branch } = student;

// console.log(name);
// // console.log(age);
// console.log(branch);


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


// 14. Difference Between Destructuring and Spread
// Destructuring	Spread
// Extracts values	Expands values
// Uses [] for arrays	Uses ...
// Uses {} for objects	Uses ...
// Helps access data	Helps copy and combine data

let languages = ["HTML", "CSS", "JavaScript", "Python"];

[first,second,third,]=languages;
console.log(first);
console.log(second);
console.log(third);


let cllg={
    names:"fayaaz",
    age:21,
    college:"AGM",
    branchs:"cse"
};

let {names,branchs} = cllg;
console.log(names);
console.log(branchs);

let aa = [10, 20, 30];
let bb = [40, 50, 60];

console.log(Array(...aa,...bb));


sal1={
    namess:"fayaz",
    ages:23,
    salry:30000
};
let upodate={
    ...sal1,
    salry:214324
};

console.log(upodate);