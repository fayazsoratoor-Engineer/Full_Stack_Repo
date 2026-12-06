function greet(){
    console.log("my name is fayaz");
    console.log("RCB fan");
}

greet();

function add(a,b){
    return a+b;
}

console.log(add(9,2));
console.log(add(1,6));

function clg(name="sahil"){
    console.log("Hello, " + name);
}

clg("fayaz");
clg();



function marks(m1,m2,m3){
    console.log("Subject 1: " + m1);
    console.log("Subject 2: " + m2);
    console.log("Subject 3: " + m3);
    total = m1+m2+m3;
    console.log("Total marks: " + total);
    percentage = (total/300)*100;
    console.log("Percentage: " + percentage + "%");
}

marks(90,80,70);