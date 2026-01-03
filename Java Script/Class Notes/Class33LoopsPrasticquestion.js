//Q6. Ask user for a number and say if it's postitve or nagative -- Use prompt and condation 

/*let num = +prompt("number btao");
if(num<0){
    console.log(num +" Nagative number");
}else{
    console.log(num+ " number is positive");
}*/


//Q7. Ask user’s age and check if eligible to vote If age >= 18 → “Eligible”, else → “Not eligible”
/*let age = +prompt("Aapni age btao");

if(age>18){
    console.log("Eligibal for vote");
}else{
    console.log("not elizable for vote");
}*/

//## Accecptation healding in if-esle----->
// use ne input mai kitne bhi spaces de diye to usko heandel krne ke liye `.trim`(for space heandling in user input) usse sare space hut jata hai or jo input milta hai wo hi prompt/input leta hai. Ex-->

//#1 Case--> ager user ne bina kuch input diye cancle kr diya to usko hendal krne ke liye 
let age = +prompt("age btao");
if(age===null){
    console.error("You pressed cancle");
} 

//#2 Case--> ager user ne bina kuch input diye cancle kr diya to usko hendal krne ke liye 
if(age.trim()===""){
    // isme user cahhe kitni bhi spaces da ke aapne input mai trim sabhi ko remove kr deta hai. is se space ke sare issues huta deta hai but 
}

// Final code 
let age2 = +prompt("Age btao");
if(age===num){
    console.error("aapne cancle ka button dawa diya");
}else{
    if(age.trim()===""){
        console.log("Enter code propely");
    }
}









//Q8. Print multiplication table of 5 Use loop to print 5 × 1 to 5 × 10.
/*let num = +prompt("number btao");
for(let i = 1; i<11; i++){
    console.log(`${num} x ${i} = ${num*5}`);
}*/