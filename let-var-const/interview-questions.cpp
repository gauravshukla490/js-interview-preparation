//question : 1 -> output?
console.log(a);
var a = 10;

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++

//question : 2 -> output?
console.log(a);
let a = 10;


//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
//question : 3 -> output?
var a = 10;

{
    let a = 20;
    console.log(a);
}

console.log(a);

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

//question : 4 -> output?
let a = 10;

{
    var a = 20;
}

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

//question : 5 -> output?
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 0);
}

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

//question : 6 -> output?
const user = {
    name: "Gaurav"
};

user.name = "Rahul";

console.log(user.name);

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// question : 7 -> output?
function test() {
    console.log(a); // ❌ ReferenceError
    let a = 10;
}

test();

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
//question : 8 -> output?
var x = 1;

function test() {
    var x = 2;

    if (true) {
        let x = 3;
        console.log(x);
    }

    console.log(x);
}

test();
console.log(x);