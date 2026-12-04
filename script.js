// console.log('Hello Bhaiki haal chal hain');
// let a =6;
// console.log(a*a);
// let x= document.querySelector("h1");
// console.log(x);
// x.innerHTML ="Changed";  // changed the html heading 



// let b = document.querySelector("h2");
// b.style.color="green";
// b.style.backgroundColor="Black";
// b.style.fontFamily ="Gill Sans";
// let c = document.querySelector("h3");
// c.style.color="blue";
// c.style.fontFamily ="Gill Sans";


// // After two seond changed the content of the heading 
// setTimeout(function(){
//     c.innerHTML ="Changed";  
// },2000);


//  In DOM => Event Listener

let x= document.getElementById("ele1");


// Only then changed the background color changer when i click the content otherwise no anyone check  event listener 
x.addEventListener("click",function(){
    x.style.color ="yellow";
    x.style.backgroundColor ="Red";
});

// let y= document.getElementById("ele2");
// y.addEventListener("mousemove",function(){
//     y.style.color ="White";
//     y.style.backgroundColor ="Orange";
// });


let y= document.getElementById("ele2");
y.addEventListener("mouseenter",function(){
    y.style.color ="White";
    y.style.backgroundColor ="Orange";
});

// mewtwo
let z= document.getElementById("ele3");
y.addEventListener("click",function(){
    z.style.color ="black";
    z.style.backgroundColor ="purple";
});
 

// if we will leave from the Content then no color back the content 

y.addEventListener("mouseleave",function(){
    y.style.color ="black";
    y.style.backgroundColor ="white";
});






// pikachu move 
z.addEventListener("click",function(){
    x.style.color ="white";
    x.style.backgroundColor="green";
    x.innerHTML ="Bluebasaur";
});
