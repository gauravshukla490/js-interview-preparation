// 1. this in global space
console.log(this);   //-> always have the value of global object (eg. in browser , it will give window object).Global this is environment/context dependent. In a browser's classic script, it is window.

// 2. 'this' keyword inside a function
// note: this works different in strict and not strict mode

function x(){
    //in strict mode -> value will be undefined.
    //in not strict  mode -> value will be window.
    console.log(this);
}
x();

// NOTE:-
// Non-strict:   null / undefined → global object
// Strict:     null → null ,  undefined → undefined
//'this' keywords value also depends on how th function is called.

// 3. 'this' inside a objects method

const obj = {
    a:10,
    x: function(){
        console.log(this);    //obj object
        console.log(this.a);   // 10 
    }
}
obj.x();  // value of this is obj object

let user =  {
    name : "piyush",
    age:24,
    childObj : {
        newName : "gaurav",
        getDetails(){
            console.log(this.newName , "and" , this.name);  // gaurav and undefined
        }
    }
};
user.childObj.getDetails();

//4. 'this' inside an arrow function
let user2 = {
    name:"piyush",
    age:24,
    getDetails: ()=> {
        console.log(this);    //window object
    }
};
user2.getDetails();

let user3 = {
   name:"piyush",
   age:24,
   getDetails(){
    const arrow =()=> console.log(this.name);   // piyush , as it take reference of this from parent function
    arrow();
   }
};
user3.getDetails();

//5. 'this' keyword in class
class user4 {
    constructor(name){
        this.name = name;
    }

    getName(){
        console.log(this.name);
    }
}

const user4 = new user4("gaurav");
user4.getName();  // gaurav

