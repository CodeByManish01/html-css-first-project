// ## Section no. 1 --> DOM
// DOM ---> Document Object Model

// DOM mai Htmml ko secec krne ke ye trike hote hai 
/* document.getElementById
document.getElementsByClassName
document.querySelector
document.querySelectorAll
document.getElementsByTagNameNS */


// selecting element through id
//let Hlo = document.getElementById("Hlo");
// console.log(Hlo);

// Selecction therough class name
//let hlo2 = document.getElementsByClassName("Hlo");
// console.log(hlo2);

// selecting element through QuarySeleactor
//let abcd = document.querySelectorAll("h1");
// console.log(abcd); // querySelector humesa first element select krta hai 
// kai baar isme ese --> <h1 id="abcd"> hey hey Kese ho</h1>  --> pura tag hi aa jata hai isko thek se krne ke liye hum --> console.dir ka use krte hai 
//console.dir(abcd);



// let h1 = document.querySelector("h1");
// console.dir(h1);

// h1.textContent = "Mai theak hu tum btao";
// h1.innerHTML = "Move the tap";
// h1.innerText = "Game Over";



// #### Attributes -->

// ## Changing In Attributes-->
/* let a = document.querySelector("a");
a.href = "https://www.youtube.com/";
console.dir(a); */

// A tag ke attribute ko change krne ke or bhi trike hota hai tab game mai aata hai --> setAttribute & getAttribute 


//## setAttribute
// --> The setAttribute() method in JavaScript is a function of the Element interface in the Document Object Model (DOM). It is used to set the value of an attribute on a specified HTML element.

// Syntes --> 
// element.setAttribute(attributeName, value);

// Example -->
/* let a = document.querySelector("a");
console.dir(a);
a.setAttribute("href","https://youtube.com/"); */

// let img = document.querySelector("img");
// img.setAttribute("src","https://images.unsplash.com/photo-1764739913710-687d9b621e60?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyMXx8fGVufDB8fHx8fA%3D%3D");
// img.setAttribute("alt","image");


//## getAttribute
// --> In JavaScript, the getAttribute() method is used to retrieve the value of a specified attribute from an HTML element. It is part of the DOM (Document Object Model) API, allowing interaction with HTML elements and their properties.

// Syntex -->
// const attributeValue = element.getAttribute('attributeName');
// console.log(attributeValue);

//Example -->
/* let a = document.querySelector("a");
console.log(a.getAttribute("href"));
let atag = a.getAttribute("href");
console.log(atag); */

//## Remove Attribute 
// --> To remove an attribute from an HTML element using JavaScript, the removeAttribute() method is utilized. This method is called on the specific HTML element and takes the name of the attribute to be removed as an argument.

//syntext-->
// element.removeAttribute(attributeName);

//Example -->
/* let a = document.querySelector("a");
a.removeAttribute("href"); */


//###### Dynamic DOM Monuplation 
// --> createElement, appendchild, removeChild, prepend


//let a = document.querySelector("a");
//console.dir(a);

//let aa = a.getAttribute("href");
//console.log(aa);

//a.setAttribute("href", "https://youtube.com/");

// let img = document.querySelector("img");
// img.setAttribute("src","https://plus.unsplash.com/premium_photo-1734459344695-b0471ad3c28f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8")

// a.removeAttribute("href");





let h1 = document.querySelector("h1");
console.dir(h1);
h1.innerHTML = "Hello Kese Ho";