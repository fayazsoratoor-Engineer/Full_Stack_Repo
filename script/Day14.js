const greet = () => {
    console.log("my name is fayaz");
    console.log("RCB fan");
}
greet();

const add = (a,b) => {
    return a+b;
}
console.log(add(9,2));

const square=num => num*num;
console.log(square(5));
console.log(square(9));

const checknumber = (num) => {
    if(num%2==0){
        console.log(num + " is even");
    }
    else{
        console.log(num + " is odd");
    }

}
checknumber(5);
checknumber(8);