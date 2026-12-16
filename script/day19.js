function add(...numbers) {

    let sum = 0;

    for (let num of numbers) {
        sum = sum + num;
    }

    return sum;
}

console.log(add(10, 20));
console.log(add(10, 20, 30));
console.log(add(10, 20, 30, 40));

let numbers = [10, 20, 30, 40, 50];

let [first, second, ...remaining] = numbers;

console.log(first);
console.log(second);
console.log(remaining);

console.log("ma name is Fayaz");