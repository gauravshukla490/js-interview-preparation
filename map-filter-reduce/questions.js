//question : 1 -> create polyfill for map , filter , reduce.
Array.prototype.myMap = function(callback){
      let nums = [];

      for(let i = 0 ; i< this.length ; i++){
        nums.push(callback(this[i] , i , this));
      }

      return nums;
}

//question : 2-> output?
const nums = [1, 2, 3, 4, 5, 6];
const result = nums
    .filter(num => num % 2 === 0)
    .map(num => num * num);
console.log(result);

//question :3 -> output?
const nums1 = [1, 2, 3, 4, 5];

const result1 = nums1.reduce((acc, curr) => {
    if (curr % 2 === 0) {
        acc.push(curr);
    }
    return acc;
}, []);

console.log(result1);

//question : 4 -> output?  (common trap)
const nums2 = [1, 2, 3];

const result2 = nums2.map(num => {
    num * 2;
});

console.log(result2);

//question : 5 -> output?
const nums3 = [1, 2, 3];

const result3 = nums3.map(num => {
    return {
        value: num * 2
    };
});

console.log(result3);

//question : 6 -> output?
const users = [
    { name: "A", age: 20 },
    { name: "B", age: 25 },
    { name: "C", age: 30 }
];

const result4 = users.reduce((acc, user) => {
    acc[user.name] = user.age;
    return acc;
}, {});

console.log(result4);

//question : 7 -> return only name of students in capital.
let students = [
  { name: "Piyush", rollNumber: 31, marks: 80 },
  { name: "Jenny", rollNumber: 15, marks: 69 },
  { name: "Kaushal", rollNumber: 16, marks: 35 },
  { name: "Dilpreet", rollNumber: 7, marks: 55 },
];

//ans ->  const studentNames = students.map((student) => student.name.toUpperCase());

//question : 8 -> Return only details of those who scored more than 60 marks.
let students2 = [ 
    { name: "Piyush", rollNumber: 31, marks: 80 }, 
    { name: "Jenny", rollNumber: 15, marks: 69 },
     { name: "Kaushal", rollNumber: 16, marks: 35 }, 
     { name: "Dilpreet", rollNumber: 7, marks: 55 },
     ];

     //ans -> const ans = students2.filter((num) => num.marks > 60)

// question : 9 -> more than 60 marks and role number greater than 15 and also calculate sum of marksof all students.
let students3 = [ 
    { name: "Piyush", rollNumber: 31, marks: 80 }, 
    { name: "Jenny", rollNumber: 15, marks: 69 },
     { name: "Kaushal", rollNumber: 16, marks: 35 }, 
     { name: "Dilpreet", rollNumber: 7, marks: 55 },
     ];

     //ans -> const ans = students3.filter((stu) => stu.marks > 60 && stu.rollNumber > 15)
     // const sumMarks = students3.reduce((sum , stu) =>{
     //    return sum + stu.marks ;
     //   } ,0);


 // Question :10 -> Return only names of students who scored less than 60.

let students4 = [
    { name: "Piyush", rollNumber: 31, marks: 80 },
    { name: "Jenny", rollNumber: 15, marks: 69 },
    { name: "Kaushal", rollNumber: 16, marks: 35 },
    { name: "Dilpreet", rollNumber: 7, marks: 55 },
];

//const ans = students4.filter((stu) => stu.marks < 60).map((curr) => curr.name);

// Question : 11 -> Return total marks for students with marks greater than 60
//                after 20 marks have been added to those who scored less than 60

let students5 = [
    { name: "Piyush", rollNumber: 31, marks: 80 },
    { name: "Jenny", rollNumber: 15, marks: 69 },
    { name: "Kaushal", rollNumber: 16, marks: 35 },
    { name: "Dilpreet", rollNumber: 7, marks: 55 },
];

const ans = students5.map((stu) => {
    if(stu.marks < 60){
        stu.marks += 20;
    }
    return stu;
}).filter((stu) => {
    return stu.marks > 60 ;
}).reduce((sum , curr) => {
    return sum + curr.marks;
} , 0);