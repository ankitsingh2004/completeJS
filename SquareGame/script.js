// let s1= document.getElementById("sq1");
// s1.addEventListener("mouseenter",function(){
//     s1.style.backgroundColor="red";
// });

// s1.addEventListener("mouseleave",function(){
//     s1.style.backgroundColor="white";
// });

let s1= document.getElementById("sq1");
s1.addEventListener("mouseenter",function(){
    // here what happend math.random give the number 0 to 1 which have no  o and 1 includede 

    let r =Math.floor(Math.random()*100);
   s1.innerHTML =`<h1>${r}</h1>`
});

s1.addEventListener("mouseleave",function(){
    s1.innerHTML="<h1>1</h1>"
});

//  for  square 2 

let s2 = document.getElementById("sq2");
let clr ="red";

s2.addEventListener("mouseenter", function(){
  if(clr=="red"){
    s2.style.backgroundColor = "red";
    clr ="green";
  }

  else if(clr=="green"){
    s2.style.backgroundColor = "green";
    clr ="blue";
  }
  else {
    // clr =="red"
    s2.style.backgroundColor ="blue";
    clr ="red"
    
  }
});

s2.addEventListener("mouseleave", function(){
    s2.style.backgroundColor="white";
});

//  for the square 3 random color 


// rgb(a,b,c)

let s3 =document.getElementById("sq3");
s3.addEventListener("mouseenter",function(){

let r1=Math.floor(Math.random()*256);
let r2 = Math.floor(Math.random()*256);
let r3 =Math.floor(Math.random()*256);

s3.style.backgroundColor =`rgb(${r1}, ${r2},${r3} )`;
});

s3.addEventListener("mouseleave",function(){
s3.style.backgroundColor="white";
});


// for square 4 if i will click on the sq4 than change all the box color chnage 
let s4 = document.getElementById("sq4");
s4.addEventListener("click",function(){

    let x1 = Math.floor(Math.random()*256);
    let x2 = Math.floor(Math.random()*256);
     let x3 =Math.floor(Math.random()*256);
    s1.style.backgroundColor =`rgb(${x1},255,255)`;
    s2.style.backgroundColor=`rgb(255,${x2},255)`;
    s3.style.backgroundColor=`rgb(255,255,${x3})`;
});
s4.addEventListener("mouseleave",function(){
    s1.style.backgroundColor ="white";
    s2.style.backgroundColor="white";
    s3.style.backgroundColor="white";
})