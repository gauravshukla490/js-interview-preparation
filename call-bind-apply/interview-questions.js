//question : 1 -> predict the output
const person1 = {name : "gaurav"};

function sayHi(age){
    return `${this.name} is ${age}`;
}
console.log(sayHi.call(person1 , 24)); //guarav is 24
console.log(sayHi.bind(person1 , 24));  //it will give us a function.it cannot be executed as of now.

//question: 2 -> predict the output.
const age = 10;

var person = {
    name: "gaurav",
    age : 20 ,
    getAge : function(){
        return this.age;
    },
};
var person2 = {age : 24};
person.getAge.call(person2);    //24  -> because , initially this has context of person object but we have given getAge function a new this context which is person2.


//question: 3 -> predict the output.

var status = "cool";

setTimeout(() => {
    const status = "lovely";

    const data = {
        status : "not good",
        getStatus(){
            return this.status;
        },
    };

    console.log(data.getStatus());          //not good
    console.log(data.getStatus.call(this)); //cool
},0);
//explanation : 1.data.getStatus() is called as an object method, so this = data and it returns data.status → not good.
//              2.data.getStatus.call(this) explicitly sets this to the outer/global this, so it returns the global status → cool.

//question : 4 -> call printAnimals such that it prints all animals in object.

const animals = [
    {species : "lion" , name:"king"},
    {species : "whale" , name: "queen"},
];

function printAnimals(i){
    this.print = function (){
        console.log("#" + i + " " + this.species + ": " + this.name);
    };
    this.print();
}

for(let i = 0 ; i < animals.length ;i++){
    printAnimals.call(animals[i] , i);
}

// question : 5 -> find max in array.
const numbers = [5, 6, 2, 3, 7];
console.log(Math.max.apply(null, numbers));

//apply() is useful when a function expects individual arguments but we have them in an array; it converts the array into individual arguments.

//question : 6 -> predict the output.

function f(){
    console.log(this);
}

let user = {
    g : f.bind(null),
}

user.g();

//question : 7 -? bind chaining.
function f(){
    console.log(this.name);
}

f = f.bind({name: "john"}).bind({name:"Ann"});
f();          //john   , Chained bind() calls do not override the this value set by the first bind(); the first binding remains effective.

//question 8 : partial application for login function

function checkPassword(ok , fail){
    let password = prompt("password?","");
    if(password == "gaurav") ok();
    else fail();
}

let user2 = {
    name : "gaurav shukla",

    login(result){
        console.log(this.name + (result ? "login success" : "login failed"));
    },
};

checkPassword(? , ?);
//ans -> checkPassword(user.login.bind(user,true) ,user.login.bind(user,false));

//question : 9 -> explicit binding with arrow function.
const age = 10;
var person = {
    name : "gaurav",
    age : 20 ,
    getAgeArrow : () => console.log(this.age),
    getAge : function() {
        console.log(this.age);
    },
};
var person2 = {age : 24};

person.getAgeArrow.call(person2); //output?  ->window.age , which is udefined
person.getAge.call(person2); // output?  ->24

// question : 10 -> create a polyfill for call method , apply method.
let car1 = {
    color : "red",
    company : "ferrari",
};

function purchaseCar(currency , price){
    console.log(`i have purchased ${this.color} - ${this.company} car for ${currency}${price}`);

}

Function.prototype.myCall = function(context={}, ...args){
if(typeof this !== 'function') throw new Error(this + "its not a function");

context.fn = this;
const result = context.fn(...args);
delete context.fn;
return result;
}

Function.prototype.myApply = function(context = {}, args = []) {

    if (typeof this !== "function")
        throw new Error(this + " is not a function");

    if (!Array.isArray(args))
        throw new Error("Arguments must be an array");

    context.fn = this;

    const result = context.fn(...args);

    delete context.fn;

    return result;
};

//question : 11 -> predict the output.
const user3 = {
    name: "Gaurav",

    greet: function () {
        console.log(this.name);
    }
};

const fn = user3.greet.bind(user3);

const anotherUser = {
    name: "Rahul"
};

anotherUser.greet = fn;

anotherUser.greet();

//question : 12 -> predict the output.
const user4 = {
    name: "Gaurav",

    greet: function (city) {
        console.log(this.name, city);
    }
};

const fn2 = user4.greet.bind(user4, "Delhi");

fn2.call({
    name: "Rahul"
}, "Mumbai");


//cheat sheet 
//call
//→ immediately execute
//→ this set
//→ arguments individually

//apply
//→ immediately execute
//→ this set
//→ arguments array mein

//bind
//→ new function return
//→ this permanently bind
//→ arguments bhi pre-fill kar sakta hai

//arrow function
//→ own this nahi
//→ lexical this
//→ call/apply/bind cannot change this