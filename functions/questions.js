//question : 1 -> output?
function test(a, b = 10) {
    console.log(a, b);
}

test(5);
test(5, undefined);
test(5, null);

//question : 2 -> output?
function test() {
    console.log("Hello");
}

let result = test();

console.log(result);

// question : 3 -> output?
sayHello();

function sayHello() {
    console.log("Hello");
}

//question : 4 -> output ?
sayHello();

const sayHello = function () {
    console.log("Hello");
};

//question : 5 -> output?
function greet() {
    console.log("Hello");
}

setTimeout(greet, 1000);

setTimeout(greet(), 1000);

//question : 6 -> output?
const getUser = () => {
    name: "Gaurav";
};

console.log(getUser());

//question : 7 -> output?
function getUser() {
    return
    {
        name: "Gaurav"
    };
}

console.log(getUser());


//question : 8 -> output?
function test(a, b) {
    console.log(a);
    console.log(b);
    console.log(arguments);
}

test(10);
test(10, 20, 30);

//question : 9 -> output?
function test(a, b, ...rest) {
    console.log(a);
    console.log(b);
    console.log(rest);
}

test(10, 20, 30, 40, 50);

//question : 10 -> output?
function normal() {
    console.log(arguments);
}

const arrow = () => {
    console.log(arguments);
};

normal(10, 20);
arrow(10, 20);

//question : 11 -> output?
for (let i = 0; i < 3; i++) {
    setTimeout(() => {
        console.log(i);
    }, 100);
}

//question : 12 -> outpuut?
function change(a, user) {
    a = 100;
    user.name = "Rahul";
}

let x = 10;

let person = {
    name: "Gaurav"
};

change(x, person);

console.log(x);
console.log(person.name);

//question : 13 -> output?
function change(a, user) {
    a = 100;
    user.name = "Rahul";
}

let x = 10;

let person = {
    name: "Gaurav"
};

change(x, person);

console.log(x);
console.log(person.name);

//question : 14 -> output?
(function (x) {
    return function (y) {
        console.log(x);
    }(2);
})(1);             

//question : 15 -> output?
var x = 21;

var fun = function () {
    console.log(x);
    var x = 20;
};

fun();                     //undefined