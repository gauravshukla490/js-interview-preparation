// ===============================
// let, var & const
// ===============================

// var
// -> Function scoped
// -> Can be redeclared
// -> Can be reassigned
// -> Hoisted
// -> Before declaration -> undefined

var x = 10;
var x = 20; // ✅ Redeclaration
x = 30;     // ✅ Reassignment


// let
// -> Block scoped
// -> Cannot be redeclared in same scope
// -> Can be reassigned
// -> Hoisted
// -> TDZ (Temporal Dead Zone)
// -> Before declaration -> ReferenceError

let y = 10;
y = 20;     // ✅ Reassignment
// let y = 30; // ❌ Redeclaration


// const
// -> Block scoped
// -> Cannot be redeclared
// -> Cannot be reassigned
// -> Hoisted
// -> TDZ
// -> Must be initialized during declaration

const z = 10;
// z = 20; // ❌ Reassignment
// const z = 30; // ❌ Redeclaration
// const a; // ❌ Must initialize


// ===============================
// Scope
// ===============================

// var -> Function Scope
// let & const -> Block Scope

if (true) {
    var a = 10;
    let b = 20;
    const c = 30;
}

console.log(a); // 10
// console.log(b); // ❌
// console.log(c); // ❌


// ===============================
// Hoisting
// ===============================

// var -> hoisted with undefined

console.log(p); // undefined
var p = 10;


// let & const -> hoisted but in TDZ

// console.log(q); // ❌ ReferenceError
let q = 20;


// ===============================
// Redeclaration vs Reassignment
// ===============================

// var   -> Redeclare ✅  Reassign ✅
// let   -> Redeclare ❌  Reassign ✅
// const -> Redeclare ❌  Reassign ❌


// ===============================
// const with Objects & Arrays
// ===============================

// const prevents reassignment,
// but does NOT prevent mutation.

const user = {
    name: "Gaurav"
};

user.name = "Rahul"; // ✅ Mutation
// user = {};        // ❌ Reassignment

const arr = [1, 2, 3];

arr.push(4); // ✅ Mutation
// arr = [5, 6]; // ❌ Reassignment


// ===============================
// Best Practice
// ===============================

// const -> Default choice
// let   -> When reassignment is needed
// var   -> Generally avoid in modern JS


// ===============================
// QUICK REVISION
// ===============================

// var
// Function Scope | Redeclare ✅ | Reassign ✅ | Hoisted | undefined

// let
// Block Scope | Redeclare ❌ | Reassign ✅ | Hoisted | TDZ

// const
// Block Scope | Redeclare ❌ | Reassign ❌ | Hoisted | TDZ

//note : we can shadow var with let , but let cannot be shadowwed by var.
//reason ->  var can be shadowed by let because let creates a new block scope,
//           but var cannot shadow let because var ignores block scope and conflicts
//           with the existing let declaration in the same function/global scope.