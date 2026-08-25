/*
========================================================
              MAP / FILTER / REDUCE
========================================================

All three are Array Higher-Order Functions.

Higher-Order Function:
A function that takes another function as an argument
or returns a function.

--------------------------------------------------------
1. MAP
--------------------------------------------------------

Purpose:
- Transforms every element of an array.
- Returns a NEW array.
- Does not modify the original array.
- The returned array has the SAME length as the original.

Syntax:

array.map((element, index, array) => {
    return transformedValue;
});

Callback parameters:
1. element
2. index
3. array

Example:
*/

const nums = [1, 2, 3, 4, 5];

const doubled = nums.map((num) => {
    return num * 2;
});

console.log(doubled);
// [2, 4, 6, 8, 10]

console.log(nums);
// [1, 2, 3, 4, 5]


/*
Short form:
*/

const squares = nums.map(num => num * num);

console.log(squares);
// [1, 4, 9, 16, 25]


/*
--------------------------------------------------------
2. FILTER
--------------------------------------------------------

Purpose:
- Selects elements based on a condition.
- Returns a NEW array.
- Does not modify the original array.
- Only elements for which the callback returns TRUE
  are included.

Syntax:

array.filter((element, index, array) => {
    return condition;
});

Callback parameters:
1. element
2. index
3. array

Important:
The returned array can have the SAME or FEWER elements
than the original array.

Example:
*/

const numbers = [1, 2, 3, 4, 5, 6];

const evenNumbers = numbers.filter(num => {
    return num % 2 === 0;
});

console.log(evenNumbers);
// [2, 4, 6]


/*
Short form:
*/

const greaterThanThree = numbers.filter(num => num > 3);

console.log(greaterThanThree);
// [4, 5, 6]


/*
--------------------------------------------------------
3. REDUCE
--------------------------------------------------------

Purpose:
- Reduces all array elements into a single result.
- Can return any type:
  number, string, object, array, etc.

Syntax:

array.reduce((accumulator, currentValue, index, array) => {
    return updatedAccumulator;
}, initialValue);

Callback parameters:
1. accumulator
2. currentValue
3. index
4. array

Important:
The accumulator stores the result returned from the
previous iteration.

Example:
*/

const arr = [1, 2, 3, 4, 5];

const sum = arr.reduce((acc, curr) => {
    return acc + curr;
}, 0);

console.log(sum);
// 15


/*
REDUCE STEP-BY-STEP

Array: [1, 2, 3]

Initial accumulator = 0

Iteration 1:
acc = 0
curr = 1
return 1

Iteration 2:
acc = 1
curr = 2
return 3

Iteration 3:
acc = 3
curr = 3
return 6

Final result = 6
*/


/*
--------------------------------------------------------
REDUCE WITHOUT INITIAL VALUE
--------------------------------------------------------

If no initial value is provided, the first element
becomes the initial accumulator.

Example:

[1, 2, 3].reduce((acc, curr) => {
    return acc + curr;
});

Initial:
acc = 1
curr = 2

Then:
acc = 3
curr = 3

Final result = 6

Recommendation:
Prefer providing an initial value when possible.
*/


/*
--------------------------------------------------------
COMMON REDUCE USE CASES
--------------------------------------------------------
*/

// Sum

const total = [10, 20, 30].reduce((acc, curr) => {
    return acc + curr;
}, 0);


// Maximum value

const values = [10, 5, 30, 20];

const max = values.reduce((acc, curr) => {
    return Math.max(acc, curr);
}, -Infinity);


// Product

const product = [1, 2, 3, 4].reduce((acc, curr) => {
    return acc * curr;
}, 1);


/*
--------------------------------------------------------
REDUCE TO CREATE AN OBJECT
--------------------------------------------------------
*/

const people = [
    { name: "A", age: 20 },
    { name: "B", age: 25 },
    { name: "C", age: 30 }
];

const peopleByName = people.reduce((acc, person) => {

    acc[person.name] = person.age;

    return acc;

}, {});

console.log(peopleByName);

// {
//     A: 20,
//     B: 25,
//     C: 30
// }


/*
--------------------------------------------------------
REDUCE FOR FREQUENCY COUNT
--------------------------------------------------------
*/

const fruits = [
    "apple",
    "banana",
    "apple",
    "orange",
    "banana",
    "apple"
];

const frequency = fruits.reduce((acc, fruit) => {

    acc[fruit] = (acc[fruit] || 0) + 1;

    return acc;

}, {});

console.log(frequency);

// {
//     apple: 3,
//     banana: 2,
//     orange: 1
// }


/*
========================================================
             MAP vs FILTER vs REDUCE
========================================================

MAP
→ Transform every element.

[1, 2, 3]
    ↓ map(x => x * 2)
[2, 4, 6]


FILTER
→ Select elements based on a condition.

[1, 2, 3, 4]
    ↓ filter(x => x % 2 === 0)
[2, 4]


REDUCE
→ Accumulate elements into a final result.

[1, 2, 3, 4]
    ↓ reduce((acc, x) => acc + x, 0)
10


========================================================
              QUICK INTERVIEW RULE
========================================================

"Transform every element?"
→ MAP

"Select elements based on a condition?"
→ FILTER

"Combine/accumulate elements into one result?"
→ REDUCE


Examples:

Double every number
→ map

Get all even numbers
→ filter

Calculate total salary
→ reduce

Find maximum
→ reduce

Count frequency
→ reduce

Convert an array into an object
→ reduce


========================================================
              IMPORTANT DIFFERENCES
========================================================

map():
- Returns a new array.
- Same number of elements as the original array.

filter():
- Returns a new array.
- Same or fewer elements than the original array.

reduce():
- Returns the accumulated result.
- Can return any data type.


========================================================
              CALLBACK PARAMETERS
========================================================

map:
(element, index, array)

filter:
(element, index, array)

reduce:
(accumulator, currentValue, index, array)


========================================================
              COMMON MISTAKES
========================================================

1. Forgetting to return in map():

nums.map(num => {
    num * 2;        // WRONG
});

Correct:

nums.map(num => {
    return num * 2;
});


2. Not returning a proper condition in filter():

nums.filter(num => {
    return num * 2;
});

Correct:

nums.filter(num => {
    return num > 2;
});


3. Forgetting to return the accumulator in reduce():

nums.reduce((acc, curr) => {
    acc + curr;     // WRONG
}, 0);

Correct:

nums.reduce((acc, curr) => {
    return acc + curr;
}, 0);


========================================================
              ONE-LINE MEMORY TRICK
========================================================

map    → TRANSFORM
filter → SELECT
reduce → ACCUMULATE

========================================================
*/