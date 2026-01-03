//Q1. Open any website → right-click → Inspect → Console → type: document.title
//Ans --> https://prnt.sc/VlCkUy0qZVvB

//Q2. Try: alert(“Hello from Sheryians!”)
//alert("Hello from Sheryians!");

//Q3. Write one line in your own words: “If HTML is skeleton, CSS is clothes — what is JS?”
// --> Functionality

//Q4. Write one example of where you’ve seen JS being used (like popup, animation, etc.)

//Q5. Create an HTML file and link JS file like this:
// <script src="JsAssingment1.js"></script>

//Q6. In app.js, write: console.log(“Connected!”)
// console.log("“Connected!”");

//Q7. Move the script tag to the section and see what happens.
/* <section>
    <script src="JsAssingment1.js"></script>
 </section>  */
//  script tag ko section mai likhne se humeri website ya page ke loding mai errors aane lahte hai. 
// jab website ki html code line-by-line chalne lagta hai tab issue aatahi google bot ko jab website ki lode kta hai 
// jese hi usko section ke ander script tag milta hai to wo wha per js ke code ko lote krne lagta hai and us time html ki aaage ke 
// codes ki loding ruck jati hai or js ke code phele lode hota hai jis se console mai errors aata hai and is se ux bhi kaharb hota hai 

//Q8. 4. Try using defer:
/* script defer src="script1.js"></script>
<script defer src="script2.js"></script> */
//<script defer src="JsAssingment1.js"></script>

//Q9. Open console and type: 2 + 2. ==> Answer is https://prnt.sc/dzmDllr_3vRm

//Q10. Type: alert(“Hi”)
// alert("Hi");


//Q11. Try: prompt(“Your name?”)
/* let name = prompt("Your name?");
console.log("Hello! "+ name); */

//Q12. Type: let city = “Bhopal”; city
// let city = "Bhopal";
// console.log(city + " Rajsthan"); 

// Variables and Keywords (var, let, const) ---->

//Q1. Declare your name using all three: var a = “Harsh”; let b = “Sheryians”; const c = “School”
// var a = " Manish";
// let b = " Manish";
// const c = " Manish";

//Q2. Try reassigning them: a = “Updated”; b = “Updated”; c = “Updated”.
// var a = "Updated";
// a= "aman"
// let b = " Updated";
// b = "rohit";
// const c = " Updated";
// c = "pawan";
// console.log(a);  --> a ke new value aa rha hai
// console.log(b);  --> isme bhi new valye aa rhi hai
//console.log(c);

//Q3. Create a variable inside curly braces using let and log it outside.
// {
//     let b = "home";
// }
// console.log(b); // shows errors b is not defined kue ki humne jo variavle define kiya hai wo curly braces mia create kiya hai.

//Q4. Predict output before running

//Q5. Log name, age, and city using console.log, console.info, console.warn.
/*let name = "manish";
let age = 23;
let city = "Delhi";

console.log(name);
console.info(age);
console.warn(city); 
                                                                
answer --> log mai normaly print ho jata hai & info mai jab hum print krate hai and warn per warn sign deta hai.*/

//Q6.Use prompt to take user’s name → alert a welcome message.
/*let name = prompt("User name");
alert("Welcome " + name);   */                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 

//Q7. Log typeof of user’s input.
/*let data = +prompt(" Enter Data");
console.log(typeof data);*/

//Q8. Try: let age = prompt(“Enter age:”); console.log(age + 5); observe what happens.
/*let age = +prompt("Enter age:");
console.log(age + 5);*/

//Q9. Working with Strings

//Q10. Remove semicolon and check if code still runs.
/*console.log("Hello")
ans --> code bins semicollon ke bhi chal rha hai*/

//Q11. Combine two statements in one line and see if it breaks.

/*let a = "manish";
let b = " Kumar";
console.log(a + b);*/

//3. Write 3 console.log statements without semicolons and predict output.
/*console.log("mankin")
console.log("mankin")
console.log("mankin")
answer - > print ho rhe hai bina semi colln ke*/

//Q4. Expressions vs Statements
// console.log(4+5);

//Q5. Try: let y = (5 + 10) * 2; console.log(y)
/*let y = (5 + 10) * 2;
console.log(y); output --> 30;*/


//Q6. Data Types
//let age = 25; let name = "Harsh"; let isStudent = true; let skills = ["JS",
//"HTML"]; let user = { city: "Bhopal" }; let x = null; let y; let z = Symbol("id")
// Log typeof each variable.
// Change one value and recheck typeof.
// Try adding a number and string together

/*let age = 25;
let name = "Manish";
let isStudent = true;
let skills = ["js","html"];
let user = {city: "Delhi"};
let x = null;
let y;
let z = Symbol("id");

console.log(typeof(age));
console.log(typeof(name));
console.log(typeof(isStudent));
console.log(typeof(skills));
console.log(typeof(user));
console.log(typeof(x));
console.log(typeof(y));
console.log(typeof(z));*/

//Special Values
//1. Log 1 / 0, 0 / 0, Number(“abc”), undefined + 1
//2. Write what appears (Infinity, NaN, etc.)
//3. Write one line explaining when to use null vs undefined

/*console.log(1/0); //--> Infinity
console.log(0/0); //--> NaN
console.log(undefined+1);// Nan*/
// nan  ka usr hum jab krke krte hai jab hume pta hai ki kisi variable ki value future mai kuch hogi bhi aabhi nhi is liye mai us variable ki value NaN de rha hu & undefined jab aata hai jab humne kisi variable ki value addign nhi kiya hota ya koi variable to decalre kr diya but usko initilize nhi kiya.

//Primitive vs Reference
/*1. let x = 5; let y = x; y = 10; console.log(x, y)
2. let obj1 = { name: “Harsh” }; let obj2 = obj1; obj2.name = “Sheryians”;
console.log(obj1.name)
3. Observe which one changes together.
4. Draw memory boxes on paper to visualize difference.*/

/*let x = 5;
let y = x;
y=10;
console.log(x,y); //output --> x=5,y=10.*/

let obj1 = {name: "Harhs"};
let obj2 = obj1;
obj2.name = "Sheryians";
console.log(obj1); //output --> Sheryans

















































//  Q. Compare the scoping behavior of var, let, and const in a for loop.
// for(let i = 1; i<=10; i++){
//     console.log(i);
// }console.log(i);
// Answer --> let se define bariable ko hum currly bracess ke bahar call nhi kr sakte kue ki let blog scoop hota hai. 

// for(var i = 1; i<=10; i++){
//     console.log(i);
// }console.log(i);
// Answer --> var se created variable ko hum currly bracess ke bhar bhi call kr 
// sakte hai kue ki wo global scoop hota hai or ye currly ki rescept nhi karta ye ek function la scoop hota hai  

// for(const i = 1; i<=10; i++){
//     console.log(i);
// }console.log(i);
// Answer --> const ke define variable ki value fix hoti hai jo value ek baar declare ho gai wo ho usko chnage nhi kr sakte 
// ies liye ye loop nhi cla or ye bhi block scoop hota hai isko hi currly bracess ke bahar access nhi kr sakte 

// let count = 0;
// for(let i = 1; i<=5; i++){
//     let num = +prompt("Enter your Number");

//     count++;
// }

// function kahan(){
//     console.log("kahana kha lo");
// }

// function doSomething(){
//     console.log(arguments[2]);
// }
// doSomething("manish", 90, "karan", 89);




