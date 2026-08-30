// ============================================================
//                  CLOSURES IN JAVASCRIPT
// ============================================================


// ------------------------------------------------------------
// 1. WHAT IS A CLOSURE?
// ------------------------------------------------------------

// A closure is created when a function remembers and can access
// variables from its lexical scope even after the outer function
// has finished executing.
//
// Interview definition:
//
// "A closure is a function together with its lexical environment."
//
// OR
//
// "A closure allows a function to access variables from its
// outer scope even after the outer function has finished execution."


// ------------------------------------------------------------
// 2. BASIC EXAMPLE
// ------------------------------------------------------------

function outer() {

    let x = 10;

    function inner() {
        console.log(x);
    }

    return inner;
}

const fn = outer();

fn(); // 10


// What happened?
//
// 1. outer() is called.
// 2. x = 10 is created.
// 3. inner() is returned.
// 4. outer() finishes execution.
// 5. fn() still has access to x.
//
// Why?
//
// Because inner() forms a closure over the variable x.


// ------------------------------------------------------------
// 3. CLOSURE = FUNCTION + LEXICAL ENVIRONMENT
// ------------------------------------------------------------

// The most important thing to remember:
//
// Closure is not just the function.
//
// It is the function along with the surrounding lexical
// environment that it can access.


// ------------------------------------------------------------
// 4. LEXICAL SCOPE
// ------------------------------------------------------------

// Lexical scope means that scope is determined by where the
// function is written/defined, not where it is called.

let x = 10;

function outer2() {

    let x = 20;

    function inner2() {
        console.log(x);
    }

    return inner2;
}

const fn2 = outer2();

fn2(); // 20


// inner2() was defined inside outer2(),
// so it has access to outer2()'s x.


// ------------------------------------------------------------
// 5. CLOSURE MAINTAINS STATE
// ------------------------------------------------------------

function counter() {

    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

const c = counter();

c(); // 1
c(); // 2
c(); // 3


// count is preserved between function calls.
//
// The outer function has already finished,
// but count is still accessible through the closure.
//
// This is one of the most important uses of closures:
// MAINTAINING STATE.


// ------------------------------------------------------------
// 6. EACH FUNCTION CALL CAN CREATE A SEPARATE CLOSURE
// ------------------------------------------------------------

function createCounter() {

    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const c1 = createCounter();
const c2 = createCounter();

console.log(c1()); // 1
console.log(c1()); // 2

console.log(c2()); // 1
console.log(c2()); // 2


// c1 and c2 have separate lexical environments.
//
// c1 -> its own count
// c2 -> its own count


// ------------------------------------------------------------
// 7. CLOSURE FOR DATA PRIVACY
// ------------------------------------------------------------

// Closures can be used to create private variables.

function createAccount(initialBalance) {

    let balance = initialBalance;

    return {

        deposit(amount) {
            balance += amount;
        },

        getBalance() {
            return balance;
        }
    };
}

const account = createAccount(1000);

account.deposit(500);

console.log(account.getBalance()); // 1500

// balance cannot be directly accessed:
//
// account.balance // undefined
//
// Only the returned functions can access balance.
//
// This is called DATA PRIVACY / ENCAPSULATION.


// ------------------------------------------------------------
// 8. FUNCTION FACTORY
// ------------------------------------------------------------

// A function factory is a function that creates and returns
// another function.
//
// Closures make this possible.

function multiplyBy(x) {

    return function (y) {
        return x * y;
    };
}

const double = multiplyBy(2);
const triple = multiplyBy(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15


// double remembers x = 2.
// triple remembers x = 3.
//
// This happens because of closures.


// ------------------------------------------------------------
// 9. CLOSURE WITH CALLBACKS
// ------------------------------------------------------------

function greet() {

    let message = "Hello";

    setTimeout(function () {
        console.log(message);
    }, 1000);
}

greet();


// The callback function accesses message from its outer scope.
//
// Even though greet() has finished,
// the callback can still access message.
//
// Therefore, the callback forms a closure over message.


// IMPORTANT:
//
// A callback is not automatically a closure.
//
// A callback forms a closure when it accesses variables
// from its surrounding lexical scope.


// ------------------------------------------------------------
// 10. CLOSURE + SETTIMEOUT
// ------------------------------------------------------------

function test() {

    let x = 10;

    setTimeout(function () {
        console.log(x);
    }, 1000);
}

test();

// Output after 1 second:
//
// 10
//
// The callback remembers x through closure.


// ------------------------------------------------------------
// 11. VERY IMPORTANT INTERVIEW QUESTION:
//     VAR + LOOP + SETTIMEOUT
// ------------------------------------------------------------

for (var i = 0; i < 3; i++) {

    setTimeout(function () {
        console.log(i);
    }, 1000);
}


// Output:
//
// 3
// 3
// 3


// WHY?
//
// var is FUNCTION-SCOPED.
//
// There is only one i variable.
//
// After the loop finishes:
//
// i = 3
//
// When callbacks execute later,
// all callbacks access the same i through closure.
//
// Therefore:
//
// 3
// 3
// 3


// ------------------------------------------------------------
// 12. LET + LOOP + SETTIMEOUT
// ------------------------------------------------------------

for (let i = 0; i < 3; i++) {

    setTimeout(function () {
        console.log(i);
    }, 1000);
}


// Output:
//
// 0
// 1
// 2
//
//
// WHY?
//
// let is BLOCK-SCOPED.
//
// Each iteration gets its own binding of i.
//
// Each callback closes over its corresponding i.
//
// Therefore:
//
// callback 1 -> i = 0
// callback 2 -> i = 1
// callback 3 -> i = 2


// ------------------------------------------------------------
// 13. FIXING VAR USING IIFE + CLOSURE
// ------------------------------------------------------------

for (var i = 0; i < 3; i++) {

    (function (x) {

        setTimeout(function () {
            console.log(x);
        }, 1000);

    })(i);
}


// Output:
//
// 0
// 1
// 2
//
//
// The IIFE creates a new variable x for every iteration.
//
// Each callback closes over its own x.


// ------------------------------------------------------------
// 14. CLOSURE + IIFE
// ------------------------------------------------------------

// IIFE = Immediately Invoked Function Expression.

(function () {

    let secret = "password";

    console.log(secret);

})();


// secret cannot be accessed outside the IIFE.
//
// Closures + IIFEs were historically used to create
// private variables and avoid polluting the global scope.


// ------------------------------------------------------------
// 15. CLOSURE + CURRYING
// ------------------------------------------------------------

function add(a) {

    return function (b) {
        return a + b;
    };
}

const add10 = add(10);

console.log(add10(5)); // 15


// The returned function remembers a = 10.
//
// This is possible because of closure.
//
// NOTE:
//
// Closure and currying are NOT the same thing.
//
// Currying is a technique.
// Closure is a JavaScript behavior/mechanism.


// ------------------------------------------------------------
// 16. CLOSURE + MEMOIZATION
// ------------------------------------------------------------

function createMemoizedSquare() {

    const cache = {};

    return function (n) {

        if (cache[n]) {
            return cache[n];
        }

        const result = n * n;

        cache[n] = result;

        return result;
    };
}

const square = createMemoizedSquare();

console.log(square(5)); // 25
console.log(square(5)); // 25 from cache


// cache is private.
//
// The returned function remembers cache through closure.
//
// This is useful for MEMOIZATION.


// ------------------------------------------------------------
// 17. CLOSURE + ENCAPSULATION
// ------------------------------------------------------------

// Encapsulation means keeping internal data protected
// and exposing controlled access to it.
//
// Closures can provide this behavior.

function bankAccount(balance) {

    return {

        deposit(amount) {
            balance += amount;
        },

        withdraw(amount) {
            balance -= amount;
        },

        getBalance() {
            return balance;
        }
    };
}

const account2 = bankAccount(5000);

account2.deposit(1000);

console.log(account2.getBalance()); // 6000


// balance is not directly accessible.
//
// The methods access balance through closure.


// ------------------------------------------------------------
// 18. CLOSURE AND SCOPE CHAIN
// ------------------------------------------------------------

let a = 10;

function outer3() {

    let b = 20;

    function inner3() {

        let c = 30;

        console.log(a);
        console.log(b);
        console.log(c);
    }

    inner3();
}


// When inner3() looks for a variable:
//
// 1. Current scope
// 2. Outer scope
// 3. Global scope
//
// This is the SCOPE CHAIN.
//
// Closures rely heavily on lexical scope and the scope chain.


// ------------------------------------------------------------
// 19. CLOSURE VS SCOPE
// ------------------------------------------------------------

// Scope:
// Defines where a variable can be accessed.
//
// Closure:
// Allows a function to retain access to variables
// from its lexical environment.

//
// Easy way to remember:
//
// Scope = WHERE a variable is accessible.
//
// Closure = FUNCTION REMEMBERS its surrounding environment.


// ------------------------------------------------------------
// 20. CLOSURE VS CALLBACK
// ------------------------------------------------------------

// Callback:
// A function passed to another function to be executed later
// or when some operation is completed.
//
// Closure:
// A function that retains access to its lexical environment.
//
// A callback CAN be a closure if it accesses outer variables.


// ------------------------------------------------------------
// 21. CLOSURE VS CURRYING
// ------------------------------------------------------------

// Closure:
// Function remembers variables from its lexical scope.
//
// Currying:
// Converting a function with multiple arguments into a
// sequence of functions that take one argument at a time.
//
// Currying often uses closures,
// but closure itself is not currying.


// ------------------------------------------------------------
// 22. CLOSURE AND GARBAGE COLLECTION
// ------------------------------------------------------------

// If a closure still references a variable,
// that variable may remain reachable in memory.
//
// Example:

function outer4() {

    let largeData = new Array(1000000);

    return function () {
        console.log(largeData.length);
    };
}

const fn4 = outer4();


// largeData is still needed by fn4,
// so it cannot simply be garbage collected while that
// reference remains reachable.


// ------------------------------------------------------------
// 23. CAN CLOSURES CAUSE MEMORY PROBLEMS?
// ------------------------------------------------------------

// Yes.
//
// If a long-lived closure keeps references to large objects
// that are no longer needed, memory can remain occupied.
//
// Therefore:
//
// Closures are not inherently memory leaks.
//
// But unnecessary long-lived references inside closures
// can cause excessive memory retention.


// ------------------------------------------------------------
// 24. IMPORTANT OUTPUT QUESTION
// ------------------------------------------------------------

function test1() {

    let x = 1;

    return function () {

        console.log(x);

        x++;
    };
}

const f = test1();

f(); // 1
f(); // 2
f(); // 3


// x is preserved because of closure.
//
// Same lexical environment is being used.


// ------------------------------------------------------------
// 25. IMPORTANT OUTPUT QUESTION
// ------------------------------------------------------------

function test2() {

    let x = 10;

    return function () {

        x = 20;

        console.log(x);
    };
}

const f2 = test2();

f2(); // 20
f2(); // 20


// x is updated inside the closure,
// and the updated value is retained.


// ------------------------------------------------------------
// 26. IMPORTANT OUTPUT QUESTION
// ------------------------------------------------------------

function outer5() {

    let x = 10;

    return function () {

        let y = 20;

        return x + y;
    };
}

const f3 = outer5();

console.log(f3()); // 30


// x -> comes from outer lexical environment
// y -> comes from current function scope


// ------------------------------------------------------------
// 27. COMMON INTERVIEW TRAP
// ------------------------------------------------------------

// Do NOT say:
//
// "Closure copies the value of the variable."
//
// Better answer:
//
// "The function retains access to the lexical environment
// and its bindings."

//
// This distinction becomes important when the variable changes.


// ============================================================
//                 REAL-WORLD USE CASES
// ============================================================

// Closures are commonly used for:
//
// 1. Data privacy
// 2. Encapsulation
// 3. Maintaining state
// 4. Function factories
// 5. Callbacks
// 6. Event handlers
// 7. Memoization
// 8. Currying
// 9. IIFEs / module patterns
// 10. Creating configurable functions


// ============================================================
//              MOST IMPORTANT INTERVIEW QUESTIONS
// ============================================================

// Q1. What is a closure?
//
// A:
// A closure is a function together with its lexical environment,
// allowing it to access outer variables even after the outer
// function has finished executing.


// Q2. Why does closure work after the outer function finishes?
//
// A:
// Because the inner function still has a reference to the
// lexical environment containing the variables it needs.


// Q3. What are practical uses of closures?
//
// A:
// Data privacy, encapsulation, maintaining state,
// callbacks, function factories, memoization and currying.


// Q4. Is every callback a closure?
//
// A:
// No.
//
// A callback becomes a closure when it accesses variables
// from its surrounding lexical scope.


// Q5. Can closures maintain state?
//
// A:
// Yes.
//
// A closure can preserve variables between multiple calls
// to the returned function.


// Q6. Can closures cause memory leaks?
//
// A:
// Closures themselves are not memory leaks, but long-lived
// closures can unnecessarily retain objects in memory.


// Q7. What is the difference between scope and closure?
//
// A:
// Scope determines variable accessibility.
// Closure allows a function to retain access to its
// lexical environment.


// Q8. Explain the var + setTimeout loop problem.
//
// A:
// var is function-scoped, so all callbacks share the same i.
// By the time callbacks execute, the loop has finished and
// i is 3. Therefore all callbacks print 3.


// Q9. Why does let fix the loop problem?
//
// A:
// let is block-scoped and creates a separate binding for
// each loop iteration, so each callback gets its own i.


// Q10. What is the simplest definition of closure?
//
// A:
// "A function that remembers its lexical environment."


// ============================================================
//                  FINAL REVISION
// ============================================================

// REMEMBER THESE 10 POINTS:
//
// 1. Closure = Function + Lexical Environment.
//
// 2. Closure is based on LEXICAL SCOPE.
//
// 3. Inner functions can access outer variables.
//
// 4. Outer function can finish,
//    but the closure can still access its variables.
//
// 5. Closures can maintain STATE.
//
// 6. Closures can provide DATA PRIVACY.
//
// 7. Callbacks can form closures.
//
// 8. var + loop + setTimeout is a very common
//    closure interview question.
//
// 9. let creates separate block-scoped bindings
//    for loop iterations.
//
// 10. Major use cases:
//     Data Privacy
//     Encapsulation
//     State
//     Function Factories
//     Callbacks
//     Memoization
//     Currying
//     Event Handlers