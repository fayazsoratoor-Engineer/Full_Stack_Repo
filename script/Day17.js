 obj={
    name:"fayaz",
    age:21
};
console.log(obj);
console.log(obj["age"]);
obj.age=23;
console.log(obj.age);
obj.city="yaraguppi";
console.log(obj);
delete obj.age;
console.log(obj);

let employee = {
    name: "Rahul",
    age: 25,
    salary: 30000,
    isWorking: true,
    skills: ["HTML", "CSS", "JavaScript"]
};

console.log(employee.name);
console.log(employee.skills);

let student = {
    name: "Fayaz",
    age: 22,

    address: {
        village: "Yaraguppi",
        district: "Dharwad"
    }
};

console.log(student.name);
console.log(student.address.village);
console.log(student.address.district);


let arr=[
    {
        name:"fayaz",
        age:21,
    },
    {
        clg:"varur",
        sir:"salya"
    }
];
console.log(arr);


let studentz = {
    id: 101,
    name: "Rahul",
    branch: "CSE",
    marks: [80, 75, 90],

    calculateTotal: function() {
        return this.marks[0] +
               this.marks[1] +
               this.marks[2];
    }
};

console.log(studentz.name);
console.log(studentz.calculateTotal());