// Whole Loop --> jab tak chalta hai tab condation true hota hai 
// Syntex --> start 
// while(Cindation){
//  == Code
//  change 
//}


//Level 2 – Slightly Tougher but Logical
//11. Allow only 3 attempts to enter correct password If user gets it right early, stop. If not → “Account locked”

let password = "manish123";
let pass = prompt("Enter your password"); 
let count = 1;

while(pass !== password){
    if(count === 3){
        console.error("Account locked");
        break;
    }
    pass = prompt("Enter your password"); 
    count++;
}