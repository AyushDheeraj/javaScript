// function cal(){
//     return {add : 12, sub : 11};
// }
// let{add, sub} = cal()
// console.log(add,sub)
// let account = {
//     balance : 5000,
//     deposite : function(amount){
//         return this.balance = this.balance + amount;
//     }
// }
// account.deposite(300);
// let x = account.balance;
// console.log(x);
// function calculate(a,b){
//     let add, sub;
//     add = a + b;
//     sub = a - b;
//     return [add, sub];
// }
// let x = 10, y = 15;
// let res = calculate(x,y);
// console.log("add : %d, sub : %d",res[0],res[1]);
// let[res1, res2] = calculate(x,y);
// console.log("add : %d, sub : %d",res1,res2);
// function calculate(p,q){
//     let a,s;
//     a = p + q;
//     s = p - q;
//     return {add : a, sub : s};
// }
// let x = 10, y = 5;
// let res = calculate(x,y);
// console.log("add : %d, sub : %d",res.add,res.sub)
// let{add, sub} = calculate(x,y);
// console.log("Addition : %d, Subtract : %d",add,sub)
// console.log("Hello World")
// // keyword identifier = value
// var a; //Declaration
// a = 50; //initilation
//  let a = 10;
//  let b = 20;
//  let c = a + b;
//  console.log("Sum of a and b : ",c)
// let a = 20
// console.log(a)
// let b = "Ayush"
// console.log(a)
// let a;
// console.log(a)
// var b;
// console.log(b)
// const c;
// console.log(c)
// int a = 12; //static typed language
// var a = 10;
// var a = "Ayush";
// var a = true; //dynamic typed language

// Data type 1.Primitive Type a.Number b.String c.Boolean d.Undefined e.Null f.Bigint
// 2.None Primitive type a.Object b.Array c.Function
// var a = 10;
// var b = 43.54;
// console.log(typeof(b));
// var c = "Ayush"
// var c = 'ayush'
// var c = "191ak"
// var c = "62836"
// console.log(typeof(c));
// var d = true;
// var d = false;
// console.log(typeof(d))
// var e;
// console.log(typeof(e))
// var f = null;
// console.log(typeof f)
// var g = 7328372352029733627317173n;
// console.log(typeof g)

// Arithematic operator
// let a = 10;
// let b = 20;
// let c = a + b;
// console.log("Sum of %d and %d is : %d",a,b,c)
// let d = a - b;
// console.log("Subtract of %d and %d is : %d",a,b,d)
// let e = a * b;
// console.log("Multiple of %d and %d is: %d",a,b,e)
// let f = a / b;
// console.log("Division of %d and %d is : %d",a,b,f)
// let g = a % b;
// console.log("Reminder of %d and %d is : %d",a,b,g)

//Comparison Operation
// let a = 10;
// let b = 5;
// console.log(a>b);
// console.log(a<b);
// console.log(a>=b);
// console.log(a<=b);
// console.log(a==b);
// console.log(5!=5)
// console.log(a===b);
// console.log(5 == "5")  // Double equal to check value 
// console.log(5 === "5") // Triple equal to check value and data type both
// console.log(40+"12") //type coercion = js do itself
// console.log(40+parseInt("5")) //type conversion = Manualy do

// Unary operators
// var a = 10;
// console.log(a++); //postfix increment
// console.log(a)
// console.log(++a); //prefix increment
// console.log(a)
// console.log(--a) //prefix decrement
// console.log(a);
// console.log(a--) //postfix decrement
// console.log(a)

// + operator
// var a = "10";
// var b = "20";
// console.log(+a + +b)
// console.log(+a + ++a + +a)

// logical operators
// var a = 10;
// var b = 20;
// console.log(a>=10 && b<30);
// console.log(a>10 || b<=20)

// // bitwise operators
// var a = 10;
// var b = 20;
// console.log(a & b);
// console.log(a | b);

// Ternery operator = condition ? "statement 1" : "statement 2"
// var a = 25;
// console.log(a>=15 ? "greater than 15":"less than 15")

// conditional Statement
// if(true){
//     console.log("Ayush is working in google")
// }else{
//     console.log("Ayush is not working in google")
// }
// let a = 10;
// if(a>20){
//     console.log("Ayush is great")
// }else if(a<20){
//     console.log("Ayush is too great")
// }else{
//     console.log("Ayush is not great")
// }
// let a = 23;
// if(a>20){
//     if(a<30){
//         console.log("a is greater than 20 but less than 30")
//     }
// }
// if(a>20 && a<30){
//     console.log("a is greater than 20 but less than 30")
// }
// a = 32;
// if(a%2 == 0){
//     console.log("%d is an even number",a)
// }else{
//     console.log("%d is an odd number",a)
// }
// var day = "june";
// switch (day){
//     case "m":
//         console.log("Monday");
//         break;
//     case "t":
//         console.log("tuesday");
//         break;
//     case "w":
//         console.log("Wednesday");
//         break;
//     case "th":
//         console.log("Thursday");
//         break;
//     case "f":
//         console.log("Friday");
//         break;
//     case "s":
//         console.log("Saturday"); 
//         break;
//     case "su":
//         console.log("Sunday")               
//         break;  
//     default:
//         console.log("Invalid day")
// }
// truthy value = any number other than zero, string, array [], Object {}
//  falsy value = 0, -0, undefine, NaN,null. enpty string ""
// if({}){
//     console.log("It is truthy value");
// }else{
//     console.log("It is falsy value")
// }

// loops
// for(var i=1; i<11; i++){
//     console.log(i)
// }
// for(100;100;100){
//     console.log(100)
// }
// for(;100;){
//     console.log("Ayush")
// }
// var i=1;
// while(i<11){
//     console.log(i)
//     i++;
// }
// while(1){
//     console.log("Ayush")
// }
// do{
//     console.log("Ayush");
// }while(1)
// let i = 1;
// do{
//     console.log("Ayush");
//     i++;
// }while(i<10)

// Function = mini heart of javaScript
// function greet(){
//     console.log("Welcome to new world");
// }
// greet()
// function decleration
// function sum(a,b){
//     console.log("sum of %d and %d is %d",a,b,a+b);
// }
// sum(10,20);
// function expression
// const substract = function(a,b){
//     console.log(a-b);
// }
// console.log(substract)
// substract(3,4)
// Arrow function
// const sub = (x,y)=> {
//     console.log(x-y)
// }
// sub(45,4)
// fed arrow function
// const greetArrow = () => "Good morning";
// console.log(greetArrow())
// const sum = (a,b) => a+b;
// console.log(sum(5,9))
// //call back function
// function hello(){
//     console.log("Hello morning")
// }
// function greet(a,b){
//     console.log(a)
//     b()
// }
// greet(3,function(){
//     console.log("call back")
// }) //higher order function
// greet("good morning",hello)
// //anonymous function
// const greet = function() {
//     console.log("Hello Everyone")
// }
// greet()
// //immediately invoked function expression (IIFE)
// (function(){
//     console.log("Hello morning")
// })();
// function greet(){
//     var a = "Ayush"
//     return a;
// }
// console.log(greet())
// var x = greet()
// console.log(x)
// function greet(){
//     var a = "Ayush"
//     function hello(){
//         var x = "Morning"
//         return x;
//     }
//     console.log(hello())
//     return a;
// }
// console.log(greet())
//  var a = 20;
//         console.log(a);
//         function sum(a,b){
//             var total = a+b;
//             function thrice(x){
//                 var three = x+x+x;
//                 return three;
//             }
//             var triple = thrice(5);
//             console.log(triple)
//             return total;
//         }
//         var total = sum(4,5);
//         console.log(total)
// console.log(a);
// var a = 20;
// greet();
// function greet(){
//     console.log("Ayush")
// }
// greet()
// console.log(hello)
// function greet(){
//     console.log("Good Morning")
// }
// var hello = function(){
//     console.log("Hello Morning")
// }
// var a = 10;
// console.log(a)
// {
//     {{{{{{{{{{{console.log(a)}}}}}}}}}}}
// }
// {
//     let a = 10;
//     console.log(a)
// }
// {
//     const a = 10;
//     console.log(a)
// }
// Hoisting = JS moves variable and function declerations to 
// the top of their scope during memory phase
// console.log(a)
// var a = 10; // Hoisted but undefined
// console.log(b)
// let b = 20;   // Hoisted but in temporal dead zone
// console.log(c)
// const c = 30;  // Hoisted but in temporal dead zone
// function counter(){   //closures = When a function "remembers" 
// its outer scope,even after that outer function has returned
//     var count = 0;
//     return function(){
//         count ++;
//         console.log(count)
//     }
// }
// var c = counter()
// console.log(c)
// c()
// c()
// c()
// c()
// c()
// c()
// c()
// Array and their methods
// var arr = [1,12,"Ayush",true,undefined,null]
// var arr = [
//     [1,2,3],
//     [11,12,13],
//     [23,45,76,]
// ]
// console.log(arr)
// console.log(arr[2])
// console.log(arr[2][0])
// console.log(arr)
// var arr = [11,12,13,14,15,16,17]
// console.log(arr)
// console.log(arr[1])
// for(var i=0; i<arr.length; i++){
//     console.log(arr[i])
// }
// arr[1] = 100;
// console.log(arr)
// var arr = [34,55,12,86,34,97,48,]
// console.log(arr.length)
// console.log(arr.indexOf(97))
// console.log(arr.includes(97))
// arr.push("Ayush",9.7)
// console.log(arr)
// var arr = [3,4,5,6,7].push(8,9,10)
// console.log(arr)
// console.log(arr.pop())
// console.log(arr)
// arr.unshift(11,"Ayush","Dheeraj")
// var x = arr.unshift(11,"Ayush","Dheeraj")
// console.log(x)
// console.log(arr.shift())
// console.log(arr)
// var c = arr.splice(2,3,"Ayush")
// arr.splice(2,0,'a','b')
// console.log(arr)
// console.log(c)
// arr.splice(2)
// console.log(arr)
// var arr1 = arr.slice(2,5)
// var arr1 = arr.slice(2)
// console.log(arr1)
// var arr = [1,2,3,4,5,6,7,8,9]
// var arr1 = arr.map(function(item,index){
//     console.log(item, index)
// })
// var arr1 = arr.map(function(item, index){
//     return item * item
// })
// console.log(arr1)
// var arr1 = arr.map((x,y)=>{
//     return x*2
// })
// console.log(arr1)
// var arr1 = arr.map(x=>x*3)
// console.log(arr1)
// var arr1 = arr.map((x)=>x>5)
// console.log(arr1)
// var arr = [3,4,5,6,7,8,9]
// var arr1 = arr.filter((item,index)=>{
//     return item%2===0
// })
// console.log(arr1)
// var arr = [3,4,5,6,7,8,9]
// var sum = arr.reduce(function(total,item,index){
//     return total += item
// },100)
// console.log(sum)
// var arr = [9,73,17,6,145,2,84,3]
// arr.sort((a,b)=>{
//     return a-b
// })
// console.log(arr)
// var arr = [3,4,5,6,7,8,9]
// var a = arr.find((item,index)=>{
//     return item==9
// })
// console.log(a)
// var arr = [3,4,5,6,7,8,9]
// var a = arr.findIndex((item,index)=>{
//     return item % 2 == 0
// })
// console.log(a)
// var arr = [1,2,3,4,5,6,7,8,9]
// var a = arr.some((item,index)=>{
//     return item>8
// })
// console.log(a)
// var arr = [1,2,3,4,5,6,7]
// var a = arr.every((item,index)=>{
//     return item >0
// })
// console.log(a)
// var arr = [1,2,3,4,5,6,7,8]
// var a = arr.reverse()
// console.log(a)
// var arr = ["a","y","u","s","h"]
// var str = arr.join("-")
// console.log(str)
// var arr1 = str.split("-")
// console.log(arr1)
// var arr1 = [1,2,3]
// var arr2 = [4,5,6]
// var arr3 = [7,8,9]
// var a = arr1.concat(arr2,arr3,arr2)
// console.log(a)
// var arr = [
//     [1,2,3,4],
//     [5,6,7],
//     [8,9,10],
//     [[[[[4,[5,6,9,[83]]]]]]]
// ]
// var arr1 = arr.flat(Infinity)
// console.log(arr1)
// Object and their method
// var person = {
//     fName : "Ayush",
//     lName : "Dheeraj",
//     age : 18,
//     isMarried : false,
//     city : {
//         Name : "Sonpur",
//         Location : "North",
//         places : {
//             place1 : "Hariharnath temple",
//             place2 : "Gola road"
//         }
//     },
//     skills : ["HTML","CSS","JS"]
// }
// console.log(person)
// person.height = 3.7
// person.age = 20
// delete person.lName
// console.log(person)
// console.log(person.fName)
// console.log(person["lName"])
// console.log(person.skills)
// console.log(person.city.places.place2)
// var person = {
//     fName : "Ayush",
//     lName : "Dheeraj",
//     age : 20,
//     sayMyName : function(){
//         console.log(this.fName + " " + this.lName)
//         return 8
//     }
// }
// console.log(person.sayMyName())
// console.log(this)
// function sayMyAge(){
//     console.log(this.age)
// }
// var person = {
//     name : "Ayush",
//     age : 18,
//     sayMyAge : sayMyAge
// }
// var person2 = {
//     name : "Dheeraj",
//     age : 20,
//     sayMyAge : sayMyAge
// }
// person.sayMyAge()
// person2.sayMyAge()
// var age = 2832;
// var person = {
//     fName : "Ayush",
//     lName : "Dheeraj",
//     age : 20,
//     sayMyName : function(){
//         console.log(this.fName + " " + this.lName)
//         return 8
//     },
//     sayMyAge : ()=>{
//         console.log(this.age)
//     }
// }
// person.sayMyName();
// person.sayMyAge();
// spread and rest
// var obj = {
//     name : "Ayush",
//     age : 18
// }
// var obj1 = {
//     city : "Sonpur",
//     height : 407,
//     ...obj
// }
// console.log(obj)
// console.log(obj1)
// var db = [4,5,6]
// function add(a,b,c){
//     console.log(a + b + c)
// }
// add(...db)
// function add(...num){
//     console.log(num)
// }
// add(1,2,3,4,5,6,7,8,9,10)
// destructuring
// var person = {
//     fName : "Ayush",
//     lName : "Dheeraj",
//     age : 20,
//     sayMyName : function(){
//         console.log(this.fName + " " + this.lName)
//         return 8
//     },
//     sayMyAge : ()=>{
//         console.log(this.age)
//     }
// }
// var {fName,lName,age} = person;
// console.log(fName)
// console.log(lName)
// console.log(age)
// var arr = [3,4,5,6,7];
// var [a,b,c,d,e] = arr;
// console.log(d)
// forOfLoops
// var arr = [3,4,5,6,7,8];
// for(let item of arr){
//     console.log(item)
// }
// forInLoops
// var arr = [3,4,5,6,7,8];
// for(var idx in arr){
//     console.log(idx)
// }
// // Object.getOwnPropertyDescriptors() vs Object.defineProperty()
// var person = {
//     fName : "Ayush",
//     lName : "Dheeraj",
//     age : 19
// }
// var key = Object.keys(person)
// console.log(key)
// var val = Object.values(person)
// console.log(val)
// var a = Object.entries(person)
// console.log(a)
// var obj = Object.fromEntries(a)
// console.log(obj)
// // for(var key in person){
// //     console.log(key)
// // }
// for(var key in person){
//     console.log(person[key])
// }
// var a = Object.getOwnPropertyDescriptors(person)
// console.log(a)
// Object.defineProperty(person,"lName",{
//     value : "Ayuvi",
//     enumerable : false,
//     writable : false,
//     configurable : false
// })
// var key = Object.keys(person)
// console.log(key)
// var val = Object.values(person)
// console.log(val)
// var a = Object.entries(person)
// console.log(a)
// var obj = Object.fromEntries(a)
// console.log(obj)
// var a = Object.getOwnPropertyDescriptors(person)
// console.log(a)
// for(var key in person){
//     console.log(person[key])
// }
// Object.assign()
// var lName = "Dheeraj";
// var person = {
//     fName : "Ayush",
//     lName ,
//     age : 19,
//     random : "random"
// }
// // console.log(person)
// var person2 = Object.assign({},{a:1,b:2,c:3,...person},person)
// console.log(person2)
// // Object.freeze() vs Object.seal()
// var person = {
//     fName : "Ayush",
//     lName : "Dheeraj",
//     age : 19,
//     random : "random"
// }
// // Object.freeze(person)
// Object.seal(person)
// person["fName"] = "Yuvika";
// person.raj = "Raj";
// delete person.lName
// console.log(person)
// // Object.hasOwn() vs  hasOwnProperty()
// var person = {
//     fName : "Ayush",
//     lName : "Dheeraj",
//     age : 19,
// }
// var a = Object.hasOwn(person,"age")
// var b = person.hasOwnProperty("lName")
// console.log(a)
// console.log(b)
// // Object.getOwnPropertyName() vs propertyIsEnumerable()
// var person = {
//     fName : "Ayush",
//     lName : "Dheeraj",
//     age : 19,
// }
// var a = Object.getOwnPropertyNames(person)
// console.log(a)
// var b = person.propertyIsEnumerable("lName")
// console.log(b)
// // deep vs shallow copy
// var person = {
//     fName : "Ayush",
//     lName : "Dheeraj",
//     age : 19,
//     city : {
//         name : "sonpur"
//     }
// }
// var person0 = person;
// person0.age = 2792;
// console.log(person)
// console.log(person0)
// var person1 = {...person};
// person1.age = 82081;
// person1.city.name = "Delhi"
// console.log(person)
// console.log(person1)
//  var person = {
//     fName : "Ayush",
//     lName : "Dheeraj",
//     age : 19,
//     city : {
//         name : "sonpur"
//     }
// }
// var person1 = JSON.parse(JSON.stringify(person));
// person1.age = 82081;
// person1.city.name = "Delhi"
// console.log(person)
// console.log(person1)
// // json = javaScript object notation
// var person = {
//     "fName" : "Ayush",
//     "lName": "Dheeraj",
//     "age" : 19
// }
// console.log(person)
// var person = {
//     fName : "Ayush",
//     lName : "Dheeraj",
//     age : 19
// }
// var jsonObj = JSON.stringify(person)
// console.log(jsonObj)
// var jsObj = JSON.parse(jsonObj)
// console.log(jsObj)
// OOPS
// var user = {
//     fName : "Ayush",
//     lName : "Dheeraj",
//     age : 18,
//     getFullName : function(){
//         return user.fName +" "+user.lName
//     },
//     getAgeYear : function(){
//         return new Date().getFullYear()-user.age
//     }
// }
// ageYear = user.getAgeYear()
// console.log(ageYear)
// console.log(user.fName+" "+user.lName)
// console.log(new Date().getFullYear()-user.age)
// Factory function
// function createUser(){
//     const user = {
//     fName : "Ayush",
//     lName : "Dheeraj",
//     age : 18,
//     getFullName : function(){
//         return user.fName +" "+user.lName
//     },
//     getAgeYear : function(){
//         return new Date().getFullYear()-user.age
//     }
// }
// return user
// }
// const user1 = createUser()
// const user2 = createUser()
// console.log(user2)
// function getFullName(){
//     return this.fName + " " + this.lName
// }
// function getAgeYear(){
//     return new Data().getAgeYear()- this.user.age
// }
// function createUser(firstName,lastName,age){
//     const user = {
//     fName : firstName,
//     lName : lastName,
//     age : age,
//     getFullName : getFullName,
//     getAgeYear : getAgeYear,
// }
// return user
// }
// const user1 = createUser("Ayush","Dheeraj",18)
// const user2 = createUser("Yuvika","Raj",19)
// console.log(user1.getFullName())
// console.log(user2.getFullName())
// var arr1 = [1,2,3,4]
// var arr2 = [5,6,7,8]
// var a1 = arr1.pop()
// console.log(a1)
// var a2 = arr2.pop()
// console.log(a2)
// const a = a1 == a2
// console.log(a)
// function createUser(firstName,lastName,age){
//     const user = {
//     fName : firstName,
//     lName : lastName,
//     age : age,
//     getFullName :createUser.methods.getFullName,
//     getAgeYear : createUser.methods.getAgeYear,
// }
// return user
// }
// createUser.methods = {
//     getFullName : function(){
//         return this.fName + " " + this.lName
//     },
//     getAgeYear : function(){
//         return new Date().getFullYear - this.age
//     }
// }
// const user1 = createUser("Ayush","Dheeraj",18)
// const user2 = createUser("Yuvika","Raj",19)
// console.log(user1.getFullName())
// console.log(user2.getFullName())
// u1 = user1.getFullName()
// u2 = user2.getFullName()
// console.log(u1)
// console.log(u2)
//  function createUser(firstName,lastName,age){
//     const user = {
//     fName : firstName,
//     lName : lastName,
//     age : age,
//     getFullName :createUser.prototype.getFullName,
//     getAgeYear : createUser.prototype.getAgeYear,
// }
// return user
// }
// createUser.prototype.getFullName = function(){
//         return this.fName + " " + this.lName
//     },
// createUser.prototype.getAgeYear = function(){
//         return new Date().getFullYear - this.age
//     }
// const user1 = createUser("Ayush","Dheeraj",18)
// const user2 = createUser("Yuvika","Raj",19)
// console.log(user1.getFullName())
// console.log(user2.getFullName())
// u1 = user1.getFullName()
// u2 = user2.getFullName()
// console.log(u1)
// console.log(u2)
// new keyword
// function greet(){
//     this.a = "Ayush";
//     this.b = "Dheeraj"
// }
// var res = new greet()
// console.log(res)
// function createUser(firstName,lastName,age){
//     this.fName = firstName;
//     this.lName = lastName;
//     this.age = age;
// }
// createUser.prototype.getFullName = function(){
//         return this.fName + " " + this.lName
//     },
// createUser.prototype.getAgeYear = function(){
//         return new Date().getFullYear - this.age
//     }
// const user1 = new createUser("Ayush","Dheeraj",19)
// console.log(user1)
// const t = user1.getFullName()
// console.log(t)
// class createUser{
//     constructor(firstName,lastName,age){
//           this.fName = firstName;
//           this.lName = lastName;
//           this.age = age;
//     }

// getFullName(){
//         return this.fName + " " + this.lName
//     }
// getAgeYear(){
//         return new Date().getFullYear - this.age
//     }
// }
// const user1 = new createUser("Ayush","Dheeraj",19)
// const user2 = new createUser("Yuvika","Raj",19)
// console.log(user1)
// console.log(user2)
// console.log(user2.getFullName())
// Super keyword
// inheritance
// class parent{
//     constructor(fName){
//         this.firstName = fName
//         console.log("Parent Constructor")
//     }
//     info(){
//         console.log("ayush")
//     }
// }
// class child extends parent{
//     constructor(x,y){
//         super()
//         this.x = "ayushhhhh";
//         this.y = y;
//     }
//     info(){
//         super.info()
//         console.log(this.x) 
//     }  
// }
// const person1 = new child("Ayush","yuvika","7")
// console.log(person1)
// prototype and __proto__
// function createUser(firstName,lastName,age){
//     this.fName = firstName,
//     this.lName = lastName,
//     this.age = age
// }
// createUser.prototype.getFullName = function(){
//         return this.fName + " " + this.lName
//     },
// createUser.prototype.getAgeYear = function(){
//         return new Date().getFullYear - this.age
// }
// const user1 = createUser("Ayush","Dheeraj",18)
// const user2 = createUser("Yuvika","Raj",19)
// const age = user1.getFullName()
// console.log(age)
// const gParent = {
//     fName : "Ayush"
// }
// const parent = {
//     __proto__:gParent,
//     lName : "Dheeraj"
// }
// const me ={
//     __proto__:parent,
//     city : "Sonpur"
// }
// console.log(me.city)
// console.log(me.lName)
// console.log(me.fName)
// Call bind and apply
// function greet(age,city){
//     console.log(`My name is ${this.name} and my age is ${age} and i am from ${city}`)
// }
// const person = {
//     name : "Ayush"
// }
// greet.call(person,736,"Srinagar")
// greet.apply(person,[729,"Delhi"])
// Timers
// console.log("1")
// setTimeout(function(){
//     console.log("2")
// },3000)
// setTimeout(function(){
//     console.log("a")
// },1000)
// console.log("3")
// setInterval(function(){
//     console.log("Ayush")
// },3000)
// callback hell
// setTimeout(function(){
//     console.log("featching user")
//     setTimeout(function(){
//         console.log("fetching poster")
//         setTimeout(function(){
//             console.log("fetching likes")
//             setTimeout(()=>{
//                 console.log("fetching comment")
//             },1000)
//         },2000)
//     },3000)
// },4000)
// promises
// const promise = new Promise(function(resolve,reject){
//     resolve("Success")
// })
// promise.then(function(result){
//     console.log("Ayush")
//     console.log(result)
// }).catch((error)=>{
//     console.log("Dheeraj")
//     console.log(error)
// })
// promise.then(function(result){
//     console.log("Ayush")
//     console.log(result)
// },function(error){
//     console.log("Dheeraj")
//     console.log(error)
// })
// promise.all
// const promise1 = new Promise((resolve,reject)=>setTimeout(()=>resolve("promise1"),1000))
// const promise2 = new Promise((resolve,reject)=>setTimeout(()=>resolve("promise2"),2000))
// const promise3 = new Promise((resolve,reject)=>setTimeout(()=>resolve("promise3"),3000))
// Promise.all([promise1,promise2,promise3]).then((result)=>{
//     console.log("Success")
//     console.log(result)
// }).catch((error)=>{
//     console.log("Error")
//     console.log(error)
// })
// tryCatch
// try{
//     var num = 10;
//     console.log(num.toUpperCase())
// } catch(error){
//     console.log(error.message)
// }finally{
//     console.log("Morning")
// }
// try{
//     console.log("Ayush")
//     throw new Error("Random Error")
// }catch(error){
//     console.log(error.message)
// }finally{
//     console.log("Executed 100%")
// }
// Async = return promise & await
// async function greet(){
//     return "Ayush"
// }
// var data = greet();
// async function hello(){
//     console.log("Before promise")
//     var result = await data;
//     console.log(result)
//     console.log("After promise")
// }
// console.log("1")
// hello()
// console.log("2")
// data.then((result)=>{
//     console.log(result)
// })