// Array --> Array js mai ek container/box hota, jisme hum multiple  values ko ek hi variable mai save kr sakte hai
// Ex--> let val =[1,2,3,4,5,6];

// Without array hume multiples values ko store krne ke liye multiple variables bane padte hai like:-
// let student1 = "manish";
// let student2 = "Pawan";
// let student3 = "Karan";

// but arraye ke help se hum multiple values ko ek hi variable mai store kr saktte hai.
/*let student = ["manish" ,"Pawan" ,"Karan"];
console.log(student.length);
student[1] = "Pankaj";
console.log(student);*/

// arraye ke kisi prticular position per value ko change krne karna 
// Ex -->
/*let arr = [1,2,3,4,5,6];
arr[3] = "karan";
console.log(arr);*/

//################### Array Methode ###################

//## 1. Adding new values in last array ---> 
//## Push() method --> array ke last mai new value ko add krta hai
/*let arr2 = [1,2,3,4,5];
arr2.push(10);  //--> adding new value  in  array, push methos se hum kisi arraye ke last mai new value ko add kr sakte hai 
console.log(arr2);*/

//## 2. Removing value from exgesting array ---> 
//## pop() Method --> arraye ke last mai se ek value ko hutane ke liye 
/* let ap = [1,2,3,4,5,6];
ap.pop();
console.log(ap);  // Output --> [1,2,3,4,5] */


//## 3. Adding new values Starting in exigesting array ---> 
//## unshift() method --> array ke starting mai new value ko add krne ke liye 
// Ex -->

/*let op = [1,2,3,4,5];
op.unshift("kumar");
console.log(op);
console.log(op[0]); */

//## 4. Removing any value from startion in arraye ---->
//## shift() method ---> array ke stating se value ko remopve kne ke liye.
/*let arr = [1,2,3,4,5];
arr.shift();
console.log(arr); */

//## 5. Removing any value from center of the Array --->
//## splice() ---> ye array mai beach ke kisi bhi index se kitni value hutani hai uske use hota hai like: (2,3)---> array mai 2nd index se next 3 values ko remove kr do. splice mai 1st number show krta hai index value and 2nd number show krta hai ki us index kr baad kitni values hutani h isme --> `splice` --> use hota hai 
//Ex-->

/*let hope = [1,2,3,4,5,6,7,8,9];
console.log(hope);
hope.splice(2,3);
console.log(hope); */


//## 6. Slice() ---> slice main arrey mai change nhi krta wo hume array ka ek new copy provide krta hai 

//Explanation — slice(2,3) ka matlab kya hota hai?
//slice(startIndex, endIndex)
//startIndex = jahan se shuru karna hai
//endIndex = jahan tak lena hai lekin endIndex wala number include nahi hota

/* let ar = [1,2,3,4,5,6,7];
console.log(ar);
let arr = ar.slice(2,6); // --> kis index se number denaa hai and kis index tak ka number dena hai ---> isme last index se ek phele ki value    tak ka hi number deta hai.
console.log(arr);
console.log(ar); */



//## Arry ki sabhi values ko reverce krne ke liye
//## Reverce() ---> reverce method ka use krke hum aapne array ko ulta kr sakte hai.
//Ex--->

/*let a = [1,2,3,4,5,6];
a.reverse();
console.log(a);  // Output --> [6,5,4,3,2,1] */

//## Array ko Addinding order mai lagana 
//## Sort() ---> array ki values ko assinding or  order mai arange kr mai --> short() --> method ka uske hota hai, --> short humesa ek function accept krta hai, jisme parameta mai 2 varibles accep krte hai and uske ander `reture` krna hota hai and uame hum variables ko addinding or desinding order mai arrange krte hai. :Like-->

/* let pp = [2,6,4,98,54,78,54,3];
let rr = pp.sort(function(a,b){
    return a-b;
})
console.log(rr); */


//######## Extra point ---> sort, map, filter, reduce, for each --> ye sabhi ek function accept krte hai 


//#### 1. forEach() Loop 
// ForEach() Loop --> Array ke her ek value ke liye ke lliye chalta hai and her value ke liye function and us fuction ke ander ka code chalata hai her ek vale ke liye.

// Importent Points..
// --> Array ke har element ko ek-ek karke process karta hai. Aur function ko call karta hai har element ke liye
// --> 
// --> Syntax:
/* let nums = [10, 20, 30];
nums.forEach(function(val){
    console.log(val);
}); */


/*let pqpq = [1,2,3,4,5,6,7];

pqpq.forEach(function(val){
    console.log(val);
})
pqpq.forEach(function(val){
    let sum = val*5;
    console.log(sum);
})
// ForEach kya krta hai --> har ek value ke liye function ko clao and parameter mai value leke aao and function ke ander likha hua code chlao  
*/



// ### 2. Map Method 
// ## map() --> map sirf tabhi uske krna hai jab hume ke new aaray banan hota hai pichhle arraye ke basis per, or map humesa return krta hai 
// --> new array mai utne hi members aate hai jitne --> member last array mai the 
// --> map deakhte hi ek blank arraye man mai ek blank array create kr liya kro and usme hum jo bhi return krenge is uske answer mai save hoaga 

//Ex--> 
/*let bb = [23,34,32, 56, 78];

let newbb = bb.map(function(val){
    return 2;
    
})

console.log(newbb); */

// map arraye ke her ek value ke liye function ko clayega and jo ki ek value accept krega and or hum jo return krenge usko new array mai store krke print krega.  ---> map foreach ki there hi hota hai but return krna aniwaraye hai. or ager hum kuch return nhi krenge to bydefault undefienf hoga

//## Importent --> jab bhi aapko asia koi case dikh jaaye jaha per ek array se naya array banega and wo naya  array kuch value ko rakhega tab map lagega.


//### Filter method
// ## Filter ek new arrya banata hai (map) ki there, filter purane arraye mai se kuch menmbers ko new arraye mai le ke jata hai. --> map mai hum jo return krte the wo new arraye mai cla jata tha, ---> but hum filter mai value nhi true/false return kre hai, fir isme je jo bhi value/condation true hoga sirf wo hi new array mai jayega. 

//Ex-->

/*let arr = [1,2,3,4,5,6,7,8,9,10];

let newarr = arr.filter(function(val){
    if(val%2===0){
        return true;
    }
})

console.log(newarr); */

//### Reduce Method 
// ## Reduce ---> ek array se ek value banana, sabhi vlaues ko calculate krke final mai ek hi value jab returna krna hota hai tab reduce ka use krte hai 
//## Seniro [1,2,3,4,5] --> is array mai jitne nhumbers hai un sabhi ka sum nilkao 

// Syntex-->
/* let ans = Array.reduce( function (accumulator, val){
        return accumulator + val;
}, 0) */

/*let red = [1,2,3,4,5];
let anss = red.reduce( function (accumulator, val){
        return accumulator + val;
}, 0)

console.log(anss); */

// step by step Explanation 
// red ko reduce kro or ek single value mai le ke aao 
// accumulator --> ek variable hota hai, iska naam hum kuch bhi rkh sakte hai, lakin jo phela wala pbanda/parametr hota hai usko hum accumulater krte hai, acculumator wo variale hota hai jiski value hum last mai define krte hai ki stating mai us variavle ki value kitni hogi, humere case mai humne `0` rkha hai. accumulator wo variable hai jo baar baar chelne per aapnni value ko yeed rkhta hai, to ye function ek ek krke clega and last mai iska jo final answer hoga wo answer mai save ho jayega reduce hoke and final answer single value mai aayega.


// ###### Array Destructuring #####
//## Array Destructuring --> array ke elements ko `tod ke` alag-alag variables mai store krna --> short cut way mai

// ## Normal way me hum aise karte:
//let arr = [10, 20, 30];
//
// let a = arr[0];
// let b = arr[1];
// let c = arr[2];

//## Destructuring me shortcut:
// let arr = [10, 20, 30];
// let [a, b, c] = arr;

// ## Some points 
// 1. Basic Array Destructuring
//let nums = [1, 2, 3];
//let [x, y, z] = nums;
//console.log(x, y, z); // 1 2 3

//2. Skip Elements (Ignore values)  ---> Agar tum kisi element ko variable me nahi rakhna chahte:
//let arr = [10, 20, 30, 40];
//let [a, , c] = arr;  // output --> a=10, c=30.

//### Spred Operator 





//##### Prastic #####

//Q1. Create an array with 3 fruits and print the seconf fruits 

/*let fruits = ["Apple","Banan", "Mango"];
console.log(fruits[1]); */

//Q2. Add "mango" at the end and "Pineapple" at the beginning of this arrey --> let fruits = ["Apple","Banan", "Mango"];
/*let fruits = ["Apple","Banana", "Papaya"];
// Mengo in end --->
fruits.push("Mango");
console.log(fruits);

// Pineapple in beginning --->
fruits.unshift("pineapple");
console.log(fruits); */

// Q3. Replace "Banana" with "Kivi" in the array
/* let fruits = ["Apple","Banana", "Papaya"];
fruits[1] = "Kivi";
console.log(fruits); */

//Q4. What is the difference between .push() and .unshift()?
// Answer ----->  push() ka use hum array last mai value ko add krne ke liye use hota hai and unshift() se hum aaray ke starting mai value ko shift krte hai 

// Q5. Remove the last item from this array using a method:
// let number = [1,2,3,4];

/* let number = [1,2,3,4];
number.pop();
console.log(number); */

// Q6. Insert "Red" and "Blue" at index 1 in this array:
// let color = ["Green", "Yellow"];

/* let color = ["Green", "Yellow"];
color.splice(1,0,"Red", "Yellow");
console.log(color); */

// Q7. Extract only the middle 3 element from this array.

/* let item =[1,2,3,4,5];
let newietm = item.slice(1,4);
console.log(newietm); */

//Q8. sort this array alphabetically and then reverce it.
let names = ["Zara", "Arjun"," mira", "Bhavya"];

names.short().reverce();