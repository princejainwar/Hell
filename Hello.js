// //console.log("Hello Javascript")
// //console.log("Welcome to CSE")
// var studentName="Aman";
// let marks=80;
// const colleges="LPU";

// console.log(studentName);
// console.log(marks);
// console.log(college);
// marks=90;
// console.log("updated marks:",marks)
// let college="LPU"
// function showcollege(){
//     console.log(college)
// }
// showcollege();
// console.log(college);

// let a=10;
// let b=3;
// console.log(a+b);
// console.log(a-b);
// console.log(a*b);
// console.log(a/b);
// console.log(a%b);
// console.log(a ** b);
// //comparision
// console.log(a>b);
// console.log(a<b);
// console.log(a === b);
// //logical
// let isstudent=true;
// let hasID=false;
// console.log(isStudent && hasID);
// console.log(isStudent &&  hasID);
// let score=50;
// score +=10;
// console.log(score);
// let age=17;
// if(age>=28){
//     console.log("Eligible");
// }
// else{
//     console.log("Not eligible");
// }

// let day=22;
// switch (day){
//     case 1:
//         console.log("Monday") ;
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     default:
//         console.log("Invalid Day");
// }


// for(let i=1;i<=5;i++){
//     if(i===3){
//         break;
//     }
//     console.log(i);
// }

// for(let i=1;i<=5;i++){
//     if(i===3){
//         continue;
//     }
//     console.log(i);
// }

// function greet(){
//     console.log("Welcome to Javascript");
// }
// greet();
// greet();

// function greetStudent(name){
//     console.log("Welcome" + name);

// }
// greetStudent("Aman")
// greetStudent("Riya")

// function add(a,b){
//     return a+b;

// }
// let result= add(10,30);
// console.log(result);

// const multiply=function(a,b){
//     return a*b;

// };
// console.log(multiply(5,4));
// const subtract=(a,b)=>{
//     return a-b;
// };
// console.log(subtract(10,4));

// let students=["Aman","Rahul ","Riya"];
// console.log(students[1]);
// console.log(students.length);

// students.push("Vikas");
// console.log(students);
// students.unshift("Rahul");
// console.log()

// let numbers=[10,20,30];
// let selected =numbers.slice(1,4);
// console.log(selected);
// console.log(numbers);
// let fruits=["Mango","Banana","Orange","Apple"];
// fruits.splice(1,2,"Kiwi","Grapes");
// console.log(fruits);

// let group1=["Prashant","Yash","riya","Vandana"];
// let group2=["Jyoti","Krishna","robert","Aakash"];
// let all=group1.concat(group2);
// console.log(all);

// let marks=[80,90,60,70];
// for(let i=0; i< marks.length;i++){
//     console.log(marks [i] );
// }


// marks.forEach(function(marks){
//     console.log (marks);

// });

// let i = 1;
// while (i <= 5){
//     console.log(i);
//     i++;
// }

// const subjects = ["HTML", "CSS","Javascript"]

// const student ={
//     name: "rahul",
//     age: 20,
//     course:"CSE"
// };
// for (const key in student) {
//     console.log(key.student[key]);

// }
// const marks =[30,40,50,60];
// const passed = marks.filter(marks)
// const updatedmarks = marks.map(marks => marks+5);
// console.log(updatedmarks);
// const marks=[50,60,70];
// const total = marks.reduce((sum,mark)=> sum+mark,0)
// console.log(total);
function displayMessage(message){
    console.log(message);
}

function calculate(a,b,callback){
    const result = a+b;
    callback(result);
}

calculate(10,20,displayMessage);


