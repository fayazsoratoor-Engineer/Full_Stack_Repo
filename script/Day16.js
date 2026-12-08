let fruits=["banana","mango","shot","ghee","papay"];
fruits.forEach(function(fruit)  {
    console.log(fruit);
});
fruits.forEach((fru,index)=>{
    console.log(fru,index);
});

let numbers = [1, 2, 3, 4, 5];
let results = numbers.map((num) => {
    return num %2==0;
});
let result = numbers.filter((num) => {
    return num %2==0;
});

console.log(result);
console.log(results);