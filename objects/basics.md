// ==========================================
// JAVASCRIPT OBJECTS — INTERVIEW NOTES
// ==========================================


// 1. OBJECT BASICS
// Object is a collection of key-value pairs.
// Keys are also called properties.
// Values can be any valid JavaScript data type.

const user = {
    name: "Gaurav",
    age: 22,
    isStudent: true
};


// 2. ACCESSING PROPERTIES

// Dot notation
console.log(user.name);

// Bracket notation
console.log(user["name"]);

// Bracket notation is useful when key is dynamic.

const key = "name";
console.log(user[key]);


// 3. ADDING / UPDATING / DELETING PROPERTIES

user.city = "Delhi";          // Add
user.age = 23;                // Update

delete user.isStudent;        // Delete


// 4. DOT vs BRACKET NOTATION

const obj = {
    name: "Gaurav",
    "first-name": "Gaurav"
};

console.log(obj.name);        // Dot notation
console.log(obj["first-name"]); // Bracket notation

// Dot notation cannot be used for keys like "first-name".
// Bracket notation is also required when the key is stored in a variable.


// 5. DYNAMIC KEYS

const key2 = "age";

console.log(user[key2]);      // 23

// user.key2 means property literally named "key2"
// user[key2] means property whose name is stored inside key2.


// 6. OBJECT METHODS

const person = {
    name: "Gaurav",

    greet: function () {
        console.log("Hello");
    }
};

person.greet();

// Function stored inside an object is called a method.


// 7. SHORTHAND PROPERTY

const name = "Gaurav";
const age = 22;

const student = {
    name,
    age
};

// Same as:
// const student = {
//     name: name,
//     age: age
// };


// 8. SHORTHAND METHOD

const user2 = {
    name: "Gaurav",

    greet() {
        console.log("Hello");
    }
};

user2.greet();


// 9. NESTED OBJECTS

const employee = {
    name: "Gaurav",
    address: {
        city: "Delhi",
        pincode: 110001
    }
};

console.log(employee.address.city);


// 10. OBJECTS CAN CONTAIN ARRAYS

const user3 = {
    name: "Gaurav",
    skills: ["JavaScript", "Node.js", "SQL"]
};

console.log(user3.skills[0]);


// 11. CHECKING PROPERTY EXISTENCE

console.log("name" in user3); // true

// hasOwnProperty() checks whether the property
// belongs directly to the object.

console.log(user3.hasOwnProperty("name")); // true


// 12. OBJECT KEYS

const obj2 = {
    name: "Gaurav",
    age: 22,
    city: "Delhi"
};

console.log(Object.keys(obj2));

// Output:
// ["name", "age", "city"]


// 13. OBJECT VALUES

console.log(Object.values(obj2));

// Output:
// ["Gaurav", 22, "Delhi"]


// 14. OBJECT ENTRIES

console.log(Object.entries(obj2));

// Output:
// [
//   ["name", "Gaurav"],
//   ["age", 22],
//   ["city", "Delhi"]
// ]


// 15. Object.keys(), values(), entries()
// All three return arrays.
//
// Object.keys(obj)    -> array of keys
// Object.values(obj)  -> array of values
// Object.entries(obj) -> array of [key, value] pairs


// 16. ITERATING OVER OBJECT

for (const key in obj2) {
    console.log(key, obj2[key]);
}

// for...in is commonly used to iterate over object properties.


// 17. OBJECT DESTRUCTURING

const user4 = {
    name: "Gaurav",
    age: 22
};

const { name, age } = user4;

console.log(name);
console.log(age);


// 18. RENAMING DURING DESTRUCTURING

const { name: userName } = user4;

console.log(userName);


// 19. DEFAULT VALUE IN DESTRUCTURING

const { city = "Delhi" } = user4;

console.log(city);


// 20. NESTED DESTRUCTURING

const user5 = {
    name: "Gaurav",
    address: {
        city: "Delhi"
    }
};

const {
    address: { city }
} = user5;

console.log(city);


// 21. SPREAD OPERATOR WITH OBJECTS

const objA = {
    name: "Gaurav",
    age: 22
};

const objB = {
    ...objA,
    city: "Delhi"
};

console.log(objB);

// Spread copies enumerable own properties
// into a new object.


// 22. OBJECT COPYING — SHALLOW COPY

const original = {
    name: "Gaurav",
    age: 22
};

const copy = { ...original };

// copy and original are different objects.


// 23. Object.assign()

const copy2 = Object.assign({}, original);

// Another way to create a shallow copy.


// 24. SHALLOW COPY IMPORTANT

const original2 = {
    name: "Gaurav",
    address: {
        city: "Delhi"
    }
};

const copy3 = { ...original2 };

copy3.address.city = "Mumbai";

// original2.address.city also becomes "Mumbai"

// Why?
// Spread creates a SHALLOW copy.
// Nested objects still share the same reference.


// 25. DEEP COPY

// Modern simple approach for JSON-compatible data:

const deepCopy = structuredClone(original2);

// Nested objects are also copied.

// structuredClone() is generally preferred over
// JSON.parse(JSON.stringify()) when supported,
// because it handles more data types correctly.


// 26. OBJECT REFERENCE

const obj3 = {
    name: "Gaurav"
};

const obj4 = obj3;

obj4.name = "Rahul";

console.log(obj3.name); // Rahul

// Objects are reference values.
// obj3 and obj4 point to the same object.


// 27. OBJECT COMPARISON

const a = { name: "Gaurav" };
const b = { name: "Gaurav" };

console.log(a === b); // false

// Even though contents are same,
// they are two different object references.


// 28. SAME REFERENCE

const c = { name: "Gaurav" };
const d = c;

console.log(c === d); // true

// Both variables reference the same object.


// 29. CONST OBJECT

const user6 = {
    name: "Gaurav"
};

user6.name = "Rahul"; // Allowed

// const does NOT make an object immutable.
// const prevents reassignment of the variable.


// user6 = {}; // ❌ TypeError


// 30. OBJECT PROPERTY WITH SPECIAL KEY

const data = {
    "first-name": "Gaurav",
    "user age": 22
};

console.log(data["first-name"]);
console.log(data["user age"]);


// 31. COMPUTED PROPERTY NAMES

const property = "name";

const user7 = {
    [property]: "Gaurav"
};

console.log(user7.name);

// [property] uses the value of property as the key.


// 32. OBJECT METHOD + this

const user8 = {
    name: "Gaurav",

    greet() {
        console.log(this.name);
    }
};

user8.greet();

// In a normal object method,
// `this` generally refers to the object
// through which the method is called.


// 33. ARROW FUNCTION AS OBJECT METHOD

const user9 = {
    name: "Gaurav",

    greet: () => {
        console.log(this.name);
    }
};

// Arrow functions do NOT have their own `this`.
// Avoid arrow functions when you need
// the object's method `this`.


// 34. OPTIONAL CHAINING

const user10 = {
    address: {
        city: "Delhi"
    }
};

console.log(user10.address?.city);

// If address is null/undefined,
// optional chaining prevents an error.


// 35. NULLISH COALESCING WITH OBJECT PROPERTY

const user11 = {
    age: null
};

console.log(user11.age ?? 18);

// ?? uses the right-side value only when
// left side is null or undefined.


// 36. Object.freeze()

const obj5 = {
    name: "Gaurav"
};

Object.freeze(obj5);

// Cannot add, delete or modify properties
// in normal use.


// 37. Object.seal()

const obj6 = {
    name: "Gaurav"
};

Object.seal(obj6);

// Cannot add or delete properties,
// but existing properties can generally be modified.


// 38. freeze vs seal
//
// Object.freeze()
// -> Cannot add
// -> Cannot delete
// -> Cannot modify
//
// Object.seal()
// -> Cannot add
// -> Cannot delete
// -> Can modify existing properties


// 39. Object.create()

const person2 = {
    greet() {
        console.log("Hello");
    }
};

const user12 = Object.create(person2);

user12.greet();

// Object.create() creates a new object
// with the specified object as its prototype.


// 40. PROTOTYPE

// Every normal JavaScript object has a prototype
// from which it can inherit properties/methods.

// Example:
// object -> prototype -> Object.prototype -> null


// 41. hasOwnProperty vs `in`
//
// "key" in obj
// -> checks own + inherited properties
//
// obj.hasOwnProperty("key")
// -> checks only own properties


// 42. Object.keys() + forEach()

Object.keys(obj2).forEach((key) => {
    console.log(key, obj2[key]);
});


// 43. CONVERT OBJECT TO ARRAY

const obj7 = {
    name: "Gaurav",
    age: 22
};

const keys = Object.keys(obj7);
const values = Object.values(obj7);
const entries = Object.entries(obj7);


// 44. CONVERT ARRAY OF ENTRIES TO OBJECT

const entries2 = [
    ["name", "Gaurav"],
    ["age", 22]
];

const obj8 = Object.fromEntries(entries2);

console.log(obj8);


// 45. IMPORTANT OBJECT METHODS
//
// Object.keys()
// Object.values()
// Object.entries()
// Object.fromEntries()
// Object.assign()
// Object.create()
// Object.freeze()
// Object.seal()
// Object.hasOwn()
// hasOwnProperty()


// ==========================================
// QUICK INTERVIEW REVISION
// ==========================================

// Object
// -> Collection of key-value pairs
//
// Access
// -> obj.key
// -> obj["key"]
//
// Dynamic key
// -> obj[key]
//
// Method
// -> Function stored inside an object
//
// Destructuring
// -> const { name } = user
//
// Spread
// -> { ...obj }
//
// Copy
// -> Spread / Object.assign() = Shallow copy
//
// Reference
// -> Objects are reference values
//
// Comparison
// -> Objects compare by reference, not by content
//
// const object
// -> Properties can be mutated
// -> Variable cannot be reassigned
//
// this
// -> Normal object method gets `this` from call-site
// -> Arrow function does not have its own `this`
//
// Object.keys()
// -> Keys
//
// Object.values()
// -> Values
//
// Object.entries()
// -> [key, value]
//
// for...in
// -> Iterates over enumerable property keys
//
// freeze()
// -> No add/delete/modify
//
// seal()
// -> No add/delete, modification allowed
//
// shallow copy
// -> Nested references are shared
//
// deep copy
// -> structuredClone()
//
// Prototype
// -> Objects can inherit properties/methods