// Function decelaration
function lolo(){
    console.log("Happy New Year");
}

// Function Expreation
let fnx = function(){
    console.log("Hello.....");
}

// Errorw function / Fat Error function
let fnc = ()=>{
    console.log("Hey..")
}


//Parameters & Arguments
function dance(v1){
    console.log(`${v1} naach rha hai`);
}

//dance("pawan");


//Add function
function sum(v1,v2){
    console.log(v1+v2);
    
}
//sum(1,5);
//sum(11,55);
//sum(111,555);

//# Default, Rest and Sprads parameters.

// Default parametiors
function add(v1=0, v2=0){ // humne jo paremeters mai v1 & v2 ki value 0 assign ki hai whi defauld parametiros hai 
    console.log(v1 + v2);
}

//add(3,5);

// Rest Parameters
function abcd(v1,...val){
        //console.log(v1);
        console.log(val[3]+val[4]);
}

//abcd(1,2,3,4,5,6,7,8,9);


// Return and Early Return Pattern
function aa(a,b){
    return a+b;
}

//let a = aa(5,5);
//console.log(a);


//# FCF -> First class funtion --> function ko value ki there treate kr sakte hai jha jha value ja sakta hai wha wha value bhi ja sakti hai
// Ex->
//var a = 12;

// hum function ko variable ki value there bhu use kr sakte hai 
/*var a = function(){
    console.log("Hello...");
}
a();*/

// hum function ki main function mai argument ke there bhi baj sakte hai jese hum kisi normal function ko call krte time value/argument pass krte ha ussi there hum function ki argumenet mai value ki there baj sakte hai or usko main function ke perameter mai accept kr sake hau, bus hume ye dhyan rkhna hai ki argumenet mai jab bhi hum koi function pass krte hai uska koi naan decalre nhi krte like-> function(){code} --> is pass function ko hum main function ke prameter mai accept krte hai and usko call krte wakh main function ke andder ji bhi humne parameter ka naam diya hota hai sath ->paranthesis brackets() lag kr usko main functon mai call krte hai. Ex-->

/*function main(val){ // val parameter acceptes passed function in argument and storing in val parameter
        main(); // calling passed function inmain function  
}
main(function(){ // passing function in argument 
    console.log("hello");
})*/



//# Higher order function  

// HOF --> hof wo function hota hai jo ki aapne parameter mai ek function accept krta hai ye wo ek function return krta hai 
//Ex->
// parameter mai function ko accept krna 
/*function hig(val){  // ek higher order function hai kue ki ye aapne paramer mai ek function ko accept kr rha hai
        val(); // yha humne us function ko call kr liya 
}
hig(function(){
    console.log("Hello...2");
})*/

// ek function return krta hai ek function
/*function asdf(){
    return function(){
        console.log("heyheyheyhey");
    }
}

asdf()(); //--> phela wala bracket asdf function ko call krta hai and 2nd baracket return function ko call krne ke liye hai */


// ## pure vs impure function

//pure function --> asie functions jo ki bahar ki vlaue ko n badle wo hi pure function hai 
//Ex->
/*let a = 12;
function pure(){
    console.log("hehehehe")
    console.log(a);
}
pure();*/

// Impure Function --> ese function jo bahar ki value bada de
// Ex->
/*function impure(){ 
    a++;        // yha bahar ke variable ki value ba
    console.log(a);
}
impure();*/

// ## Closures -> ek function jo return kre ek function aur return hone wala function humesa uske krega parent function ka koi ek variable 
// Ex->
/*function jkl(){
    let a = 10; // ye parent function ka ek variable hai 
    return function(){
        console.log(a); // return function aapne parent function ka variable use kr rha hai 
    }
} 
jkl()();*/



//##### Prastics Question

//Q1. what's the difference between function declareation and expressition in terms of hoisting?
// function decelarattion hoist hote hai iskko hum declare krne ke phle access kr sakte hai but fun expressition hoist nhi hote isko hum declare krne se phele access/ call nhi kr sakte 
// Ex->
/*lol();  // ---> this is function decelaration
function lol(){
    console.log("accessable...");
}

lololo();
let lololo = function(){
    console.log("not accessable...");
}*/


//Q2. iska kya log aayga
/*greet();

function greet (){
    console.log("Hello..")
}
// Output is --> Hello.. */

//Q3. convert this function into a arrow function 
// function multiply(a,b){
//     return a * b;
// }

/*let multiply = ()=>{
    return a * b;
}*/

//Q4. Identify parameters and arguments
/*function welcome(name){ // --> name is Parameter  
    console.loh(name);
}
welcome("manish"); //--> `Manish` is an argument */

//Q5. how many parameters dose this function have and how maniy arguments has passed

/*function demo(a,b,c){}  //--> ye function 3 parameters contain krta hai 
demo(4,5); // --> 2 argument pass kiye ja rhe hai */

//Q6. Pereduct outtput
/*function sayHi(name="Guest"){
    console.log("Hi "+name);
}
sayHi();
// Output--> Hi Guest */

//Q7. what dose the ... operator mean in parametra 
// --> it is rest oprator that store kai sari/infinte argumets in a array formate 

//Q8. use rest parameters to accept any number of scores and return the total

/*function scores(...src){
    let total = 0;
    src.forEach(function (val){
        total = total + val;
    });
    return total;  
}

let tot = scores(1,2,3,4,5,6);
console.log(tot); */

//Q9. Fix this function using Early return 
//function checkAge(age){
//    if(age<18){
//        console.log("To Young...");
//    }else{
//        console.log("Allowed...");
//    }
//}

/*function checkAge(age){
    if(age<18) return "To Young..";
    else return "Allowed...";
}

console.log(checkAge(12)); */

//Q10. Prudect output
/*function f(){
    return;
}

console.log(f()) // Output is ----> undefined */



// Q11. What dose ir mean when function we say "first class citizens"?

// --> jinko values ki there use kr sakte hai 
//Ex--> 
// 1st way jisme hum variable ki value ke place per function clte hai 
/*let ff = function(){
    console.log("heheheheh...");
}
ff();

// 2nd way ek function ke argument mai function ko pass krna 
//Ex-->

function gg(val){
    val();
}
gg(function(){
    console.log("hoooooooooo.......");
})  */


//Q12. Can you assign a function to a variable and then call it. show how.

/*let fufu = function(){ // ---> assigning finction in a variable 
    console.log("hope......");
}
fufu();   //---> calling function */

//Q13. Pass a function into another function and call it inside
/*function fun(val){
    val();
}
fun(function(){
    console.log("working.....");
});*/

//Q14. what is higer order function 

/*
// jo function return kr ek function ye aapne parameter mai accept kr ek function wo higher order function hota hai 
function hig(val){ // thsi first function is a higer order function 
    val();
}

hig(function gol(){
        console.log("Hello...");
    }); */

//Q16. pure vs impuore function 

/*let total = 0;
function addToTotal(num){
    total += num;
} // impure function hai ye  */

//Q17. Conver the above function into pure function

/*let total = 0;
function addToTotal(num){
    let newTotal = total
    newTotal += num;
}*/

//Q18. what is a closure? when is it created?
//ek esa function jo ki aapne parent function ke kise n kisi variable ko use krta ho

//Q19. preduct output
/*function outer(){
    let count = 0;
    return function(){
        count++;
        console.log(count);
    }
}
const counter = outer();
counter();
counter(); */ // --------->> isko dhange se or jada prastic krne ki need hai inke usecase ko sumjthe hue 

//Q21. convert  thsi normal function into IIFE
/*function init(){
    console.log("Initialized");
}

// IIFE
(function init(){
    console.log("Initialized");
})(); */

//Q22. what is usecase of IIFE? name one real-world use case




//#################### Prastic Questions ###############

//Q1. write a BMI Calculator
// BMI Value	Status (Body Condition)
// Less than 18.5	Underweight (kam weight)
// 18.5 – 24.9	Normal weight
// 25 – 29.9	Overweight
// 30 or Above	Obese (Motapa)

/*let weight  = +prompt("aapna Weight btao");
let Height = +prompt("aapni hight btao metters mai");

let BMI = weight/(Height*Height);
console.log(BMI);
if(BMI>=30){
    console.log("Obese (Motapa)");
}else if(BMI>=25 && BMI<=29.9){
    console.log("Overweight");
} else if(BMI>=18.5 && BMI<24.9){
    console.log("Normal weight");
}else {
    console.log("Underweight (kam weight)");
}*/

//Q2. Create a reuseable discount calculator(HOF)

