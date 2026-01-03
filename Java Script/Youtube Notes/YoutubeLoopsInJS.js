// Loops 
//    For, while, do-while
//    break, continue
//    for-of, for-each for array
//    for-in, object.entirs for object 



// #Loop --> Repert krne ko loop khte hai 
//  1 1 1 1 1 1 ---> 1 & print kr repertation hai 
//  1 2 3 4 5 6 ---> print ka repetaion hai 

// For Loop ---> 
// kaha se jana hai --> kha tak jana hai --> kese jana hai -----> is sinario mai for loop ka use hota hai jah humye ye pta ho ki kha se jana hai--> kha tak jana hai --> or kese kese jana hai tab humesa (for loop ka use hota hai jom greanti ho).

// Ex. -> ek loop bnao ji ki 1 se cle -> 50 tak jay and -> 1-1 krke jaye ----> isme for loop lgega 
// For loop Syntax -->
// for(start; end; change){
//  #code;
//}


// #while Loop ---->
// kha se nana hai --> kab rukna hai --> or kese jana hai -----> is sinario mai while loop lgega jab hum gurient nhi hota jese ki --> tab ukna jab laal color ka padh n aa jaye-> lakin hume ye pta nhi hai wo laal color ka pad kab aayega ese cases mai (While Loop) ka use hota hai.

//While loop Syntax -->
// start
// while(end){
//     #code
// chnage((Incremnet/ decremnet))
//}

// Ex --->
/*let i = 1;
while(i<33){
    console.log(i);
    i++;
}*/


// Do-while-->
// do while ka code phele ek baer clega then condation check hogi uske baad aage ka code clega ye ruk jayega, but code ek baar jarur clega 
// Syntext-->
// do{
//}
// while(condition/end){
//    #code
//}

// let a = 1;
// do{
//     console.log(a);
//     a++;
// }while(a<12);

// # Break & Continue
// for(let a = 1; a<56; a++){
//     console.log(a);
//     if(a===34){
//         break;
//     }
// }


// for(let i=1; i<67; i++){
//     if(i===50){
//         continue;
//     }
//     console.log(i);
// }


// ### Prastic Questions ###

//Q1. Print number from 1 to 10 using a for loop.
// for(let i=1; i<11; i++){
//     console.log(i);
//}
// let i=1;
// while(i<11){
//     console.log(i);
//     i++;
// }


//Q2. print number 10 to 1 using while loop.

// let i = 10;
// while(i>0){
//     console.log(i);
//     i--; 
// }

// for(let i=10; i>0; i--){
//     console.log(i);
// }

// let i = 10;
// do{
//     console.log(i);
//     i--;
// }while(i>0);



//Q3. print even number from 1 to 20 using for loop. 
// for(let i=1; i<21; i++){
//     if(i%2===0){
//         console.log(i);
//     }
// }

// for(let i=2; i<21; i+=2){
//     console.log(i);
// }

// let i = 1;
// while(i<21){
//     if(i%2===0){
//         console.log(i);
//    }
//  i++; 
// }

// let i = 2;
// while(i<21){
//     console.log(i);
//     i+=2;
// }


//Q4. print odd number from 1 to 15 using while loop.

// let i=1;
// while(i<16){
//     if(i%2!==0){
//         console.log(i);
//     }
//     i++;
// }

// let i=1;
// while(i<16){
//     console.log(i);
//     i+=2;
// }

//Q5. print the multiplaction of 5(i.e., 5 x 1 = 5 ... 5 x 10 = 50).

// for(let i=1; i<11; i++){
//  //  console.log("5 X "+ i +" = " + (i*5));
//      console.log("5 X "+ i +" = "+`${i*5}`);
// }


//Q6. find the sum of number from 1 to 100 using a loop.
// let sum = 0;
// for(let i=1; i<101; i++){
//     sum = sum + i;
// }
// console.log(sum);



//Q7. Print all numbers between 1 to 50 that are divisible by 3.
// for(let i=1; i<51; i++){
//     if(i%3===0){
//         console.log(i);
//         if(i===30){
//             break;
//         }
//     }
// }

// let i = 1;
// while(i<51){
//     if(i%3===0){
//         console.log(i);
//     }
//     i++;    
// }


//Q8. Ask the user  for a number and print wheter each number  from 1 to that number is even or odd.
// (e.g., "1 is odd" , "2 is even",...)

// let num = +prompt("number btao");
// for(i=1; i<=num; i++){
//     if(i%2===0){
//         console.log(i + " Even nnumber");
//     }else{
//         console.log(i + " odd number");
//     }
// }


//Q9. count how many numbers between 1 to 100 are divisible  by 3 and 5.

// let count = 0;
// for(let i=1; i<101; i++){
//     if(i%3===0 && i%5===0){
//         count++;
//     }
// }
// console.log(count);


//Q10. stop at first multiple of 7 
//write a loop from 1 to 100 that;
//      - prints each number  
//      - stops completely when it finds the first number divisible  by 7.

// for(let i=1; i<101; i++){
//     if(i%7===0){
//         break;
//     }
//     console.log(i);
// }


//Q11. skip multiples of 3
//  wirte a loop from 1 to 20 that:
//      - skips numbers divisible by 3.
//      - print all other numbers
// for(let i=1; i<21; i++){
//     if(i%3===0){
//         continue;
//     }
//     console.log(i);
// }


//Q12. print first 5 odd numbers only
// write a loop from 1 to 100 that:
//      - prints only 5 odd numbers 
//      - then stops the loop

// use  both  if, continue, and a conunter + braek

// Expected output:
// 1 3 5 7 9 






let count = 0;
for(let i=1; i<101; i++){
    if(i%2===1){
        console.log(i);
       count++;
    }
    if(count === 5) break;    
}