//question : 1 -> predict the output

const user = {
    firstName : "piyush!",
    getName(){
        const firstName = "piyush again!";
        return this.firstName;
    },
};
console.log(user.getName());  //piyush 

//question : 2 -> what is the result of accessing its ref? why?
function makeUser(){
    return{
        name: "john",
        ref : this,
    };
}

let user2 = makeUser();
console.log(user2.ref.name);  //empty , this is pointing to window object

//question : 3 -> what is the output?

const user3 = {
    name : "piyush agarwal",
    logMessage(){
        console.log(this.name);
    },
};
setTimeout(user3.logMessage , 1000);

//solution : user3.logMessage is passed as a function reference, not called as user3.logMessage(), so this does not refer to user3.Therefore, this.name is undefined (in a typical browser non-strict context, this refers to the global object).

//question : 4 -> whats is the output?
const user4 = {
    name : "gaurav",
    greet(){
        return `hello , ${this.name}!`;
    },
    farewell : () => {
        return `goodbye , ${this.name}!`;
    },
};

console.log(user4.greet());     // hello gaurav!
console.log(user4.farewell());   // goodbye undefined

//question : 5 -> what is the output?
var length = 4;

function callback(){
    console.log(this.length);
}

const object = {
    length : 5 ,
    method(fn) {
        fn();
    },
};
object.method(callback); // 4

// question : 6 -> implement this code.
// const result = calc.add(10).multiply(5).subtract(30).add(10);
//console.log(result.total)

//solution
 const calc ={
     total : 0,

    add(a){
        this.total = this.total +  a;
        return this;
    },
    multiply(b){
        this.total = this.total * b;
        return this;
    },
    subtract(c){
        this.total -= c;
        return this;
    },
 }