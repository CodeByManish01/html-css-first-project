//print 
// 2
// 4 6
// 8 10 12
// 14 16 18 20

// let row = 1;
// for(let i=1; 1<5; i++){
//     for(let j=1; j<=i; j++){
//         row++;
//         console.log(row);
//     }
// }

//Q1. Take two numbers from the user and print their sum.

// let num = 0;
// for(let i = 1; i<3; i++){
//    num = +prompt("number brao");
// }
// console.log(num + num); // -----> my answer is wrong 

// let num1 = +prompt("Enter first number:");
// let num2 = +prompt("Enter second number:");

// console.log(num1 + num2);



//2. Take two numbers and print which one is bigger.
/*let num1 = +prompt("Enter First number");
let num2 = +prompt("Enter Second Number");

if(num1>num2){
    console.log(num1 + " is Bigger");
}else if(num2>num1){
    console.log(num2 + " is bigger");
}else{
    console.log("Both are same");
}*/

//3. Check if a number is even or odd using `%` operator.

/*let num = +prompt("Enter your number");
if(num%2===0){
    console.log(num+" is Even");
}else{
    console.log(num+" is Odd");
}*/

// 4. Convert temperature from Celsius to Fahrenheit.

/*let cel = +prompt("Enter Celsius");
console.log("Fah = "+((cel*1.8)+32));*/

//5. Check if a person is eligible to vote (age ≥ 18).
/*let age = +prompt("Enter Your age.");
if(age>18 && age<=60){
    console.log("You are elizable for vode.");
}else if(age>=61){
    console.log("aap budhe ho");
}else{
    console.log("beta phele bre ho jao tab void dena");
}*/

//### Medium (Level 2)
//6. Take a 3-digit number and print the sum of its digits.

// let num = +prompt("3 digit ka number btao");

// let a = Math.floor(num/100);
// let b = Math.floor((num / 10) % 10); // second digit
// let c = num % 10; 

// console.log(a + b +      c);

//7. Take a number and print whether it is a multiple of 5 AND 11.

/*let num = +prompt("enter a number ");
if(num%5===0 && num%11 ===0){
    console.log(num +" ye devide ho rha hai");
}else{
    console.log( num + " ye number nahi hai" );
}*/

//8. Take salary and calculate bonus:

//   * If salary > 50000 → bonus = 20%
//   * Else bonus = 10%

/*let sal = +prompt("Aapni salary btao");
if(sal > 50000){
    console.log("you got 20% bonus");
    let bonus1 = ((sal/100)*20);
    console.log(sal+bonus1);
}else{
    console.log("you got 10% bonus");
    let bonus2 = ((sal/100)*10);
    console.log(sal+bonus2);
}*/

/*  // Sugessition
let sal = +prompt("Enter salary");
let bonus = sal > 50000 ? sal * 0.20 : sal * 0.10;
console.log("Final Salary =", sal + bonus);*/


//9. Take an integer and check if it’s positive, negative, or zero.
/* let num = +prompt("enter you number: ")
if(num===0){
    console.log(num +" is Zero");
}else if(num>0){
    console.log(num +" is Positive number");
}else{
    console.log(num +" is nagative number");
}*/

// 10. Take marks of 3 subjects and print the average.

/*let a = +prompt("Enter Your number");
let b = +prompt("Enter Your number");
let c = +prompt("Enter Your number");

console.log("Average: "+(a+b+c)/3)*/

//### **Hard (Level 3)**
//11. Check if three numbers form a Pythagoras triplet.














/*



12. Check if a year is a leap year (without using built-in functions).
13. Take a number and print the last digit, middle digit, and first digit.
14. Take 3 numbers and find the greatest and smallest.
15. Calculate electricity bill using slabs:

* 0–100 units → ₹5/unit
* 101–200 → ₹7/unit
* Above 200 → ₹10/unit

---

# ✅ **2. Control Flow – Practice Questions**

### **Easy**

16. If marks ≥ 90 print “A+”, ≥ 80 print “A”, else print “Fail”.
17. Take a number and check if it's divisible by 2 OR 3.
18. Print “Weekend” if day = 6 or 7, else print “Weekday”.

### **Medium**

19. Take three angles and check if they can form a triangle.
20. Take a character and check if it’s a vowel or consonant.
21. Take two numbers and print a menu:

* 1 → add
* 2 → subtract
* 3 → multiply
* 4 → divide
  Use switch-case.

### **Hard**

22. Validate a password:

* It must be ≥ 8 characters
* It must contain a number
* It must contain a special character

23. Take a month number and print total days (use switch).
24. Take age + gender and print travel ticket price using conditions.

---

# ✅ **3. Loops – Practice Questions**

### **Easy**

25. Print numbers from 1 to 10 using a for loop.
26. Print numbers from 10 to 1 using a while loop.
27. Print the table of any number (for → while → do-while).
28. Print all even numbers between 1 to 50.
29. Print the sum of first 20 natural numbers.

### **Medium**

30. Print the factorial of a number.
31. Print the reverse of a number (e.g., 123 → 321).
32. Count how many digits are in a number.
33. Print cube of numbers from 1 to N.
34. Take 10 numbers from user and print the largest.

### **Hard**

35. Check if a number is prime or not.
36. Print Fibonacci series up to N terms.
37. Print this pattern:

```
*
**
***
****
*****
```

38. Print this pattern:

```
5
54
543
5432
54321
```

39. Print sum of digits until a single digit remains (digital root).
40. Generate Armstrong numbers between 1–500.

---

If you want, I can also provide:

✔ solutions
✔ hints
✔ difficulty-wise worksheets
✔ 100+ advanced questions

Just say the word!*/
