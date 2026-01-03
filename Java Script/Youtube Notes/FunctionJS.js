// function declaration
// function abcd(){
//     console.log("Hello.......");
// }

// abcd();



// function expressition 

// let fun = function(){
//     console.log("function expressition");
// }
//console.log(fun);  -> ye function ko call krne ka galat trika hai.
// sahi trika kya hai  -> fun();



// Arrow function / fat arrow function 

// let fun = ()=>{
//     console.log("Hello this is fat errow function");
// }
// fun();




// Perameters & Arguments

// function abcd(v1,v2 ){ // v1 & v2 is a perameters
//     console.log(v1 , v2);
// }

// abcd("manish", "Kumar"); // here the value was passes --> these are the arguments
// abcd(10,10); // same as


// Default Parametes

// function add(v1 = 0 , v2 = 0){ // v1 & v2 to value humne buydefault 0 assign kr di ager hum koi value addign nhi krenge to bydefaul value undefined set hi jayegi
//     console.log(v1+v2);
// }
// add(5,7);

// Example

// function coffeMachine(size = "Medium"){
//     console.log("Making" + size + "Coffe");
//     console.log(`${size} size coffe making`);
// }
// coffeMachine("Large");





// Rest Operators

// function val(...val){
//     console.log(val.length);
// }

// val(1,2,3,4,5,6,7,8,9,10);






// Return Values & early return

// function add(){
//     return 10;
// }

// let val = add();
// console.log(val); 

// function abcd(val){
//     return val;
// }

// let vaal = abcd(15);
// console.log(vaal);



// function abcd(val){
//     val();
// }

// abcd(function(){
//     console.log(15);
// })



// Higher order finction 
// 1. function accepts function in parimeter 

// function abcd(val){
//     let a = val();
//     console.log(a);
// }

// abcd(function(){
//     let a  = "hi......";
//     return a;
// })



//Q8. Use rest parameter to accept any number of score and return the total score 

// function abcd(...score){
//     let totalScore = 0;
//     return totalScore = (totalScore+score);
// }

// let score = abcd(1,2,3,4,6);
// console.log(score);


//Q12 
let a = function(){
    console.log("Hello...");
}

a();