// ============================================================
// JAVASCRIPT FUNCTIONS — COMPLETE NOTES
// ============================================================


// ============================================================
// 1. WHAT IS A FUNCTION?
// ============================================================

// Function = reusable block of code
// which performs specific task.
//
// Basic syntax:
//
// function functionName(parameters) {
//     // code
// }


// Example:

function greet() {
    console.log("Hello");
}

greet(); // Hello


// IMPORTANT:
// Defining a function and calling a function are different things.
//
// Definition → creating function.
// Call/Invocation → executing function.


// ============================================================
// 2. FUNCTION DECLARATION
// ============================================================

function add(a, b) {
    return a + b;
}

console.log(add(10, 20)); // 30


// a, b → parameters
// 10, 20 → arguments
//
// Parameter = while creating function
// Argument  = values we give while calling a function


// ============================================================
// 3. RETURN
// ============================================================

function square(n) {
    return n * n;
}

let result = square(5);

console.log(result); // 25


// return:
// 1. sends value
// 2. immediately stops the execution of function.


function test() {
    console.log("A");

    return;

    console.log("B"); // NEVER EXECUTES
}

test();


// IMPORTANT MISTAKE:

function addNumbers(a, b) {
    console.log(a + b);
}

let x = addNumbers(2, 3);

console.log(x); // undefined


// because function didn;t return anything.
// return aur console.log() are not same.


// ============================================================
// 4. FUNCTION WITHOUT PARAMETERS
// ============================================================

function sayHello() {
    console.log("Hello");
}

sayHello();


// ============================================================
// 5. FUNCTION WITH PARAMETERS
// ============================================================

function greetUser(name) {
    console.log("Hello " + name);
}

greetUser("Gaurav");


// ============================================================
// 6. MULTIPLE PARAMETERS
// ============================================================

function multiply(a, b, c) {
    return a * b * c;
}

console.log(multiply(2, 3, 4)); // 24


// ============================================================
// 7. DEFAULT PARAMETERS
// ============================================================

// if arguments are not given,
// default values will be used.

function greet(name = "Guest") {
    console.log("Hello " + name);
}

greet();        // Hello Guest
greet("Gaurav"); // Hello Gaurav


// IMPORTANT:
// Default parameter is used when ->  argument === undefined


function testValue(x = 10) {
    console.log(x);
}

testValue();          // 10
testValue(undefined); // 10
testValue(null);      // null


// COMMON MISTAKE:
// null aur undefined are not same.


// ============================================================
// 8. FUNCTION DECLARATION HOISTING
// ============================================================

// Function declarations are hoisted.
//
// it means , we can call a function before its declaration.

hello();

function hello() {
    console.log("Hello");
}


// Output:
// Hello


// IMPORTANT:
// it is possible in case of function declaration.


// ============================================================
// 9. FUNCTION EXPRESSION
// ============================================================

// storing function in a variable.

const add = function (a, b) {
    return a + b;
};

console.log(add(2, 3)); // 5


// also known as anonymous function


// ============================================================
// 10. FUNCTION EXPRESSION VS FUNCTION DECLARATION
// ============================================================

// Declaration:

function add(a, b) {
    return a + b;
}


// Expression:

const add = function (a, b) {
    return a + b;
};


// MAIN DIFFERENCE:
//
// Function Declaration → hoisted
// Function Expression  → rules of variables are being followed.


// Example:

sayHi(); // Works

function sayHi() {
    console.log("Hi");
}


// But:

sayBye(); // ERROR

const sayBye = function () {
    console.log("Bye");
};


// Why?
// we cannot access const variable before initialization.
// TDZ (Temporal Dead Zone)


// ============================================================
// 11. ARROW FUNCTION
// ============================================================

// shorter method to write function inmodern js.

const add = (a, b) => {
    return a + b;
};

console.log(add(2, 3));


// Short form:

const add = (a, b) => a + b;


// if there is one parameter only:

const square = n => n * n;


// Parentheses is optional in case of single parameter.


// ZERO parameters:

const greet = () => {
    console.log("Hello");
};


// IMPORTANT:
// Arrow function don't have its own 'this'.
// it uses surrounding lexical 'this'.


// ============================================================
// 12. IMPLICIT RETURN IN ARROW FUNCTION
// ============================================================

const double = n => n * 2;


// Ye:

const double = n => n * 2;


// is equivalent to:

const double = n => {
    return n * 2;
};


// IMPORTANT MISTAKE:

const getUser = () => {
    name: "Gaurav"
};


// ❌ this will not return object.
// Curly braces will be treated as function body.


// Correct:

const getUser = () => ({
    name: "Gaurav"
});


// ============================================================
// 13. CALLBACK FUNCTION
// ============================================================

// when one function is passed to other function as arguments -> callback function.

function greet(name) {
    console.log("Hello " + name);
}

function processUser(callback) {
    callback("Gaurav");
}

processUser(greet);


// Yahan:
// greet → callback function
// processUser → higher-order function


// ============================================================
// 14. HIGHER-ORDER FUNCTION
// ============================================================

// Jo function:
// 1. accepts another function as arguments.
// OR
// 2. returns a function
//
// they are known as higher-prder functions.


function calculate(a, b, operation) {
    return operation(a, b);
}

function add(a, b) {
    return a + b;
}

console.log(calculate(10, 20, add)); // 30


// map(), filter(), reduce(), forEach()
// commonly higher-order functions .


// ============================================================
// 15. FUNCTIONS ARE FIRST-CLASS CITIZENS
// ============================================================

// in javascript , functions are treated as values.
//
// we can:
// - store a fucntion in variable
// - pass a function as arguments,
// - return a function
// - make function an objects property.


const greet = function () {
    console.log("Hello");
};

const obj = {
    sayHello: greet
};

obj.sayHello();


// ============================================================
// 16. REST PARAMETERS
// ============================================================

// used to handleunknown number of arguments ...

function sum(...numbers) {
    let total = 0;

    for (let num of numbers) {
        total += num;
    }

    return total;
}

console.log(sum(1, 2, 3));       // 6
console.log(sum(1, 2, 3, 4, 5)); // 15


// `...numbers` → REST PARAMETER
// this collects arguments inside an array.


// IMPORTANT:
// Rest parameter MUST be the last parameter.

function test(a, b, ...rest) {
    console.log(a);
    console.log(b);
    console.log(rest);
}


// ❌ Invalid:
// function test(...rest, a) {}


// ============================================================
// 17. ARGUMENTS OBJECT
// ============================================================

//  in Normal functions , `arguments` are available.

function test(a, b) {
    console.log(arguments);
}

test(10, 20, 30);


// All passed arguments can be passed in arguments.
//
// IMPORTANT:
// Arrow function doesn't have its own `arguments`.


// ============================================================
// 18. EXTRA ARGUMENTS
// ============================================================

function add(a, b) {
    return a + b;
}

console.log(add(10, 20, 30)); // 30


// JavaScript doesn't rejects extra arguments directly.
// Extra arguments can be ignored.
// (can be accesed from argumennts objects).


// ============================================================
// 19. MISSING ARGUMENTS
// ============================================================

function add(a, b) {
    return a + b;
}

console.log(add(10)); // NaN


// b = undefined
//
// 10 + undefined = NaN


// can be handled by default params:

function add(a, b = 0) {
    return a + b;
}

console.log(add(10)); // 10


// ============================================================
// 20. SCOPE IN FUNCTIONS
// ============================================================

// a variable declared inside a function , cannot be accessed outside the function.

function test() {
    let x = 10;
}

console.log(x); // ERROR


// Function ke andar ka scope → local scope


// ============================================================
// 21. GLOBAL VS LOCAL VARIABLE
// ============================================================

let x = 100;

function test() {
    let y = 200;

    console.log(x); // 100
    console.log(y); // 200
}

test();

console.log(x); // 100
// console.log(y); // ERROR


// Inner scope can access outer scope variables.
// Outer scope cannot access inner scope variables.


// ============================================================
// 22. CLOSURE
// ============================================================

// Function remembers its outer scope variables even after ouuter scope function ends.


function outer() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const counter = outer();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3


// this is closure.
//
// extremely important for interview.


// ============================================================
// 23. NESTED FUNCTIONS
// ============================================================

function outer() {

    function inner() {
        console.log("Inner");
    }

    inner();
}

outer();




// ============================================================
// 24. PURE FUNCTION
// ============================================================

// Same input → same output
// does not modify ecternal scope.

function add(a, b) {
    return a + b;
}


// Pure function


// IMPURE example:

let total = 0;

function addToTotal(x) {
    total += x;
}


// modifies external variable.
// Therefore impure.


// ============================================================
// 25. FUNCTION AS OBJECT PROPERTY / METHOD
// ============================================================

const user = {
    name: "Gaurav",

    greet: function () {
        console.log("Hello " + this.name);
    }
};

user.greet();



// ============================================================
// 26. `this` IN NORMAL FUNCTION
// ============================================================

const user = {
    name: "Gaurav",

    greet: function () {
        console.log(this.name);
    }
};

user.greet(); // Gaurav


// `this`  value generally depends on
// how function is being called.


// ============================================================
// 27. ARROW FUNCTION + THIS
// ============================================================

// don't use arrow functions blindly for object methods as it doesn't have its own 'this'.

const user = {
    name: "Gaurav",

    greet: () => {
        console.log(this.name);
    }
};


// Usually doesn't give expected output.
//
// Better:

const user = {
    name: "Gaurav",

    greet() {
        console.log(this.name);
    }
};


// ============================================================
// 28. FUNCTION PARAMETERS ARE PASSED BY VALUE
// ============================================================

// Primitive values:

function change(x) {
    x = 100;
}

let a = 10;

change(a);

console.log(a); // 10


// Why?
//
// A copy of the primitive value is passed to the function.
// Changing `x` does not change the original variable `a`.
//
// JavaScript uses PASS-BY-VALUE.



// Objects:

function changeUser(user) {
    user.name = "Rahul";
}

let person = {
    name: "Gaurav"
};

changeUser(person);

console.log(person.name); // Rahul


// Why?
//
// JavaScript is technically PASS-BY-VALUE.
//
// When an object is passed to a function,
// the value being passed is a REFERENCE to that object.
//
// Therefore, modifying the object's properties inside
// the function also modifies the original object.
//
// IMPORTANT INTERVIEW POINT:
//
// Do NOT simply say:
// "JavaScript passes objects by reference."
//
// A more technically correct explanation is:
//
// "JavaScript is pass-by-value. In the case of objects,
// the value being passed is a reference to the object."



// ============================================================
// 29. RECURSION
// ============================================================

// When a function calls itself, it is called RECURSION.

function countdown(n) {

    // BASE CASE
    if (n === 0) {
        return;
    }

    console.log(n);

    // Function calling itself
    countdown(n - 1);
}

countdown(5);


// Output:
//
// 5
// 4
// 3
// 2
// 1


// IMPORTANT:
//
// A recursive function must have a BASE CASE.
//
// The base case tells the function when to stop.
//
// Without a proper base case,
// the function can continue calling itself indefinitely
// and eventually cause a STACK OVERFLOW.



// ============================================================
// 30. COMMON MISTAKE — FUNCTION CALL VS FUNCTION REFERENCE
// ============================================================

function greet() {
    console.log("Hello");
}


// FUNCTION REFERENCE:

setTimeout(greet, 1000);


// `greet` → reference to the function.
//
// We are passing the function itself to setTimeout.
// The function will be executed later.


// FUNCTION CALL:

setTimeout(greet(), 1000);


// `greet()` → immediately executes the function.
//
// The RETURN VALUE of greet() is passed to setTimeout.
//
// These two are NOT the same.


// Remember:
//
// greet   → function reference
// greet() → function execution


// This concept is very important when working with:
//
// - Callbacks
// - setTimeout
// - Array methods
// - Event handlers



// ============================================================
// 31. COMMON MISTAKE — RETURNING AN OBJECT
// ============================================================

// Explicit return:

const getUser = () => {

    return {
        name: "Gaurav"
    };

};


// The function explicitly returns an object.


// Short syntax:

const getUser = () => ({
    name: "Gaurav"
});


// The parentheses are important.
//
// Without parentheses, `{}` is interpreted as the
// function body.
//
// With parentheses, the object is treated as an expression
// that should be returned.


// COMMON MISTAKE:

const getUser = () => {
    name: "Gaurav"
};


// ❌ This does NOT return the object.
//
// JavaScript interprets `{}` as the function body,
// not as an object to be returned.


// Correct:

const getUser = () => ({
    name: "Gaurav"
});



// ============================================================
// 32. COMMON MISTAKE — `return` LINE BREAK
// ============================================================

function getUser() {

    return
    {
        name: "Gaurav"
    };
}

console.log(getUser());


// ❌ Unexpected result:
//
// undefined
//
// Why?
//
// JavaScript's Automatic Semicolon Insertion (ASI)
// can insert a semicolon after `return`.
//
// It effectively becomes:
//
// return;
//
// Therefore, the object is never returned.


// Correct:

function getUser() {

    return {
        name: "Gaurav"
    };

}


// IMPORTANT:
//
// Keep the returned value on the same line as `return`.



// ============================================================
// 33. COMMON MISTAKE — USING `var` INSIDE LOOPS + CALLBACKS
// ============================================================

// `var` is FUNCTION-SCOPED.
//
// `let` is BLOCK-SCOPED.
//
// This difference becomes important when using
// asynchronous callbacks such as setTimeout.


// Using `var`:

for (var i = 0; i < 3; i++) {

    setTimeout(() => {
        console.log(i);
    }, 100);

}


// Output:
//
// 3
// 3
// 3


// Why?
//
// `var` creates ONE shared variable `i`.
//
// By the time the callbacks execute,
// the loop has already finished.
//
// At that point:
//
// i = 3
//
// Therefore, every callback prints 3.


// Using `let`:

for (let i = 0; i < 3; i++) {

    setTimeout(() => {
        console.log(i);
    }, 100);

}


// Output:
//
// 0
// 1
// 2


// Why?
//
// `let` is block-scoped.
//
// Each loop iteration gets its own binding/value of `i`.
//
// Each callback closes over the value associated
// with its particular iteration.
//
// This is a classic interview question involving:
//
// - Closures
// - Scope
// - var vs let
// - Asynchronous JavaScript
// - Event loop



// ============================================================
// 34. FUNCTION DECLARATION INSIDE A BLOCK
// ============================================================

// Example:

if (true) {

    function greet() {
        console.log("Hello");
    }

}


// Function declarations inside blocks can have
// confusing behavior depending on the JavaScript environment,
// strict mode, and execution context.
//
// Therefore, avoid unnecessary ambiguity in practical code.
//
// Prefer clearly scoped:
//
// - const + function expression
// OR
// - a normal function declaration in an appropriate scope.



// ============================================================
// 35. NAMED FUNCTION EXPRESSION
// ============================================================

const factorial = function fact(n) {

    if (n === 0) {
        return 1;
    }

    return n * fact(n - 1);

};


// `fact` is the internal name of the function.
//
// It can be used inside the function itself for recursion.
//
// Example:

console.log(factorial(5)); // 120


// Named function expressions can be useful for:
//
// - Recursion
// - Better debugging
// - Better stack traces
// - Giving the function a meaningful internal name



/*
============================================================
                INTERVIEW QUICK REVISION
============================================================

1. What is a function?

   → A reusable block of code that performs a specific task.


2. Parameter vs Argument?

   → Parameter = variable defined in the function definition.

   → Argument = actual value passed during the function call.


3. What is a function declaration?

   → A function defined directly using the `function` keyword.


4. What is a function expression?

   → A function assigned to a variable or used as an expression.


5. Function declaration vs function expression?

   → Function declarations are hoisted.

   → Function expressions follow the rules of the variable
     they are assigned to.


6. What is an arrow function?

   → A shorter syntax for writing functions.

   → Arrow functions do NOT have their own `this`.


7. What is a callback function?

   → A function passed as an argument to another function.


8. What is a higher-order function?

   → A function that accepts another function as an argument
     or returns another function.


9. What is a closure?

   → A function that remembers and can access variables
     from its outer lexical scope.


10. What does `return` do?

    → Returns a value from the function and stops
      the function's execution.


11. What happens when an argument is missing?

    → Its value becomes `undefined`,
      unless a default parameter is provided.


12. What happens with extra arguments?

    → JavaScript does not automatically reject extra arguments.

      They can be accessed using the `arguments` object
      in normal functions or rest parameters.


13. What is a rest parameter?

    → `...args` collects the remaining arguments into an array.


14. What is the `arguments` object?

    → A special array-like object available inside
      normal functions containing the passed arguments.


15. Does an arrow function have its own `arguments` object?

    → No.

      Arrow functions do not have their own `arguments`.


16. What is a method?

    → A function stored as a property of an object.


17. What is recursion?

    → When a function calls itself.


18. What is required in recursion?

    → A proper base case.


19. What is a pure function?

    → A function that produces the same output for the same
      input and does not cause unwanted side effects.


20. Function reference vs function call?

    → `greet`   = function reference

    → `greet()` = function execution


============================================================
                MOST COMMON MISTAKES
============================================================

❌ Treating `return` and `console.log()` as the same thing.

❌ Passing `greet()` instead of `greet` as a callback.

❌ Forgetting parentheses when implicitly returning
   an object from an arrow function.

❌ Putting the returned object on a new line after `return`.

❌ Confusing `var` and `let` in loops and closures.

❌ Assuming arrow functions have their own `this`.

❌ Assuming missing arguments automatically become `0`.

❌ Treating `null` and `undefined` as the same value.

❌ Misunderstanding rest parameters.

❌ Forgetting the base case in recursion.

❌ Assuming function declarations and function expressions
   have identical hoisting behavior.

❌ Saying "objects are passed by reference" without explaining
   the technically correct pass-by-value behavior.

❌ Modifying an object inside a function without understanding
   that the referenced object itself can be mutated.


============================================================
                ONE-LINE MEMORY TRICK
============================================================

FUNCTION
→ Reusable block of code.

PARAMETER
→ Variable in the function definition.

ARGUMENT
→ Actual value passed during the function call.

CALLBACK
→ Function passed to another function.

HIGHER-ORDER FUNCTION
→ Function that accepts or returns another function.

CLOSURE
→ Function remembers its outer lexical scope.

ARROW FUNCTION
→ Short syntax + lexical `this`.

RETURN
→ Sends a value back + stops execution.

RECURSION
→ Function calls itself.

BASE CASE
→ Condition that stops recursion.

============================================================
*/