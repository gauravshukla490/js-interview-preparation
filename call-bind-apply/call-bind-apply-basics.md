// call  ->It is a method used to immediately invoke a function with a specified this context and pass arguments individually.
var obj = { name : 'gaurav'};

function sayHello(age , profession){
    return "hello" + this.name + "is" + age + "and he is" + profession;
}
console.log(sayHello.call(obj , 24 , "software engineer"));

//apply -> apply works exactly as same as call but it accepts argumemnts in an array;
console.log(sayHello.apply(obj , [24 , "software engineer"]));

// Bind -> It creates and returns a new function with a specified this context. It does not execute the function immediately.
const user = {
    name: "Gaurav"
};
function greet(age, city) {
    console.log(this.name, age, city);
}
// Bind `this` and first argument
const boundGreet = greet.bind(user, 21);

// Execute later
boundGreet("Delhi");
