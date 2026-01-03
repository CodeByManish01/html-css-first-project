// let a = document.querySelector("h1");
// console.log(a);

// a.innerHTML = "Dom seakh lo....";
// a.style.backgroundColor = "black"
// a.style.color = "white";

// a.addEventListener("click", function(){
//    a.innerHTML = "Gym Cle...."
//     a.style.backgroundColor = "pink"
//     a.style.color = "blue"
// })

// let b = Math.random()*10
// console.log(b);


var box = document.querySelector("#box");
var btn = document.querySelector("button");



btn.addEventListener("click",function(){
    var c1 = Math.floor(Math.random()*256);
    var c2 = Math.floor(Math.random()*256);
    var c3 = Math.floor(Math.random()*256);

    box.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`;
   // box.innerHTML = `rgb(${c1}, ${c2}, ${c3})`;
})


