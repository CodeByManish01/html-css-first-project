//console.log("wiking....");

//####Level 1 – Pure Beginner Practice

//Q7. Ask user’s age and check if eligible to vote --> If age >= 18 → “Eligible”, else → “Not eligible”.

/*let age = +prompt("Age btao");
if(age>17 && age<70){
    console.log("Eligible");
}else{
    console.log("Not eligible");
}*/

//Q8. Print multiplication table of 5. Use loop to print 5 × 1 to 5 × 10.

// Question Explanation --> 
// user se number input lo jis number ka use table deakhna chata hai 
// user jo number de usko ek variable mai save kro and uska table user ko print ka ke dikha do.

// Code --->
/*
let num = +prompt("number bato");
for(let i=1; i<11; i++){
    console.log(num +` X ${i} = ${num * i}`);
} */


//9. Count how many numbers between 1 and 15 are greater than 8 Loop and count conditionally.

// Question Explanation --> 
// ek loop bano jo ki 1 se 15 tak cle 
// loop ke bahar ek count naam ka variable bano jo ki loop ke current value 8 se jata hone per count ki value ko plus plus ke de.
// and end mai is loop mai 8 se uper jitne bhi number ho usnka count print kra do 

// Code ----->
/*
let count = 0;
for(let i=1; i<16; i++){
    if(i>8){
        count++;
    }
}
console.log(count); */


// Q10. Ask user for password and print access status --> Hardcoded correct password. Compare with user input.
//Question Explanation -->
// user se ek password input lo usko ek variable mai save kro 
// usker ke password ko Exgesting(Hardcoded) password se math kro ager password match ho jaye to pring krna --> "Access Grented" or match n ho to print krna "Access denied".

//Code --->
/*
let pass = prompt("aapna password btao");
let password = "hello";
if(pass === password){
    console.log("Access Grented");
}else{
    console.log("Access Denied" );
}*/


