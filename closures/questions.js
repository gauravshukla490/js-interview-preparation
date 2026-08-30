//question : 1 -> output?
let count = 0;

(function printCount() {
    if (count === 0) {
        let count = 1;
        console.log(count);     //1
    }
    console.log(count);         //0
})();

// Ques 2: Write a function that would allow you to do this

var addSix = createBase(6);                  //answer
addSix(10); // returns 16                    // function createBase(num){
addSix(21); // returns 27                    //     return function(innerNum){
                                             //       return num + innerNum;
                                             //        }
                                             //    }

//question : 3 -> output?
function createFunctions() {
    var functions = [];

    for (var i = 0; i < 3; i++) {
        functions.push(function () {
            console.log(i);
        });
    }

    return functions;
}

const funcs = createFunctions();

funcs[0]();
funcs[1]();
funcs[2]();

//question : 4 -> output?
function createFunctions() {
    var functions = [];

    for (let i = 0; i < 3; i++) {
        functions.push(function () {
            console.log(i);
        });
    }

    return functions;
}

const funcs = createFunctions();

funcs[0]();
funcs[1]();
funcs[2]();

//question : 5 ->output?
for (var i = 0; i < 3; i++) {
    setTimeout(function () {
        console.log(i);
    }, 1000);
}

// question : 6 -> output?
for (var i = 0; i < 3; i++) {
    (function (i) {
        setTimeout(function () {
            console.log(i);
        }, 1000);
    })(i);
}

//question : 7 -> output?
function test() {
    var x = 10;

    function inner() {
        console.log(x);
    }

    x = 20;

    return inner;
}

const fn = test();

fn();

//question : 8 -> output?
function createCounter() {
    let count = 0;

    return {
        increment: function () {
            count++;
        },
        getCount: function () {
            return count;
        }
    };
}

const counter = createCounter();

counter.increment();
counter.increment();

console.log(counter.getCount());           //ans :- Both methods are closures created inside the same createCounter() execution, so both have access to the same lexical environment containing count.

//question : 9 -> output?
function outer() {
    let x = 10;

    return function inner() {
        x++;
        console.log(x);
    };
}

const a = outer();
const b = outer();

a();
a();
b();
a();
b();

//question : 10 -> output?
function outer() {
    let count = 0;

    return function () {
        return ++count;
    };
}

const fn = outer();

console.log(fn);
console.log(fn());
console.log(fn());