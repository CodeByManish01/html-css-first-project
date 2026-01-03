// Conterol flow - yese sare programs jime hum desigion making krate hai usme controflow kaam mai aata hai.
// if, else, if else, else if, switch case, Turnery operator, early return pattern

// if, else, if else, else if  --> ye hi deside krti hai ki code ka kon sa hissa clega 
// if(True){
//    #code --> if ke ander ka code clega
//}else{
//      #code --> ager if false hua to else ka code clega.
//    }

// Ex.->
// if(admin && loggedin){
//    #code --> ager ye condition true hogi to ye code cleha
//  }else if(admin){
//    #code --> ager uper wala condition true nhi hua or sirf ye condition true hua ti ye code clega 
//  }else{
//    #code --> ager uper ke dono condition false hui to else ka code clega
//  }


// Switch case
// syntex --> 
//switch(Value){ --> switch humesa ek value accept krta hai or wo value jis case se match hota hai wo code chalta hai.
//    case 1:
//        break;
//    case 2:
//        break;
//    case 3:
//        break;
//    default:
// }

// Ex --> 

// let val = +prompt("number btao");
// switch(val){ 
//    case 1:
//         console.log("Hello1");
//        break;
//    case 2:
//         console.log("Hello2");
//        break;
//    case 3:
//         console.log("Hello3");
//        break;
//    default:
//     console.log("Hello4");
// }



// Early return pattern 
 

// function getval(val){
//     if(val<30) return "D";
//     else if(val<50) return "C";
//     else if(val<70) return "B";
//     else return "A";
// }

// console.log(getval(val = +prompt("Number bato")));


// Q. solve this question through if else, switch case and early return patern

// Write a function getGrade(Score) that:
// -> Takes a student's marks (0 to 100)
// -> Returns the grade based on this logic:
// 90 - 100 A+
// 80 - 89 A
// 70 - 79 B
// 60 - 69 C
// 33 - 59 D
// - 0 32 F
// Anything else Invaled marks 


// //1. thorugh simple if else

// function getGrade(marks){
//     if(marks>=0 && marks<=32){
//         console.log("F");
//     }else if(marks>=33 && marks<=59){
//         console.log("D");
//     }else if(marks>=60 && marks<=69){
//         console.log("C");
//     }else if(marks>=70 && marks<=79){
//         console.log("B");
//     }else if(marks>=80 && marks<=89){
//         console.log("A");
//     }else if(marks>=90 && marks<=100){
//         console.log("A+");
//     }else{
//         console.log("Invaled marks");
//     }
// }


// getGrade(marks = +prompt("Aapne marks btao"));


//2. through switch case
//function getGrade(marks){
// let marks = +prompt("Aapna number batao");
// switch(true){
//     case (marks>=0 && marks<=32):
//         console.log("F");
//     break;
//     case(marks>=33 && marks<=59):
//         console.log("D");
//     break;
//     case(marks>=60 && marks<=69):
//         console.log("C");
//     break;
//     case(marks>=70 && marks<=79):
//         console.log("B");
//     break;
//     case(marks>=80 && marks<=89):
//         console.log("A");
//     break;
//     case(marks>=90 && marks<=100):
//         console.log("A+");
//     break;
//     default:
//         console.log("Invalid marks");
// }
// }

// getGrade(marks = +prompt("Aapna number batao"))

// 3. through Early Return
// function getGrade(marks){
//     if(marks>=0 && marks<=32) return "F";
//     else if(marks>=33 && marks<=59) return "D";
//     else if (marks>=60 && marks<=69) return "C";
//     else if (marks>=70 && marks<=79) return "B";
//     else if(marks>=80 && marks<=89) return "A";
//     else if (marks>=90 && marks<=100) return "A+";
//     else return "Invalid marks";
// }

// console.log(getGrade(marks = +prompt("Aapna number bato")));

//Rock paper scissors logic

function rockPaperScissors(user , computr){
    if(user === computr) return "Drow";
   if(user ==="paper" && computr ==="rock") return "user win";
   else if(user === "rock" && computr ==="scissors") return "user win";
   else if(user == "scissors" && computr === "paper") return "user win";
   else return "computer win";

}
console.log(rockPaperScissors("rock","rock"));

