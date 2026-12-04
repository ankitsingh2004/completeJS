// // Que write code to generate a random number


// // let num =Math.random()*10;
// // console.log(num);  

// // Que write code to generate a random number
// // between o and 9
// let num = Math.floor(Math.random()*10);
// console.log(num);

// console.log(Math.sqrt(3.14));
// console.log(Math.cbrt(10));
// console.log(Math.floor(-3,8));
// console.log(Math.ceil(5,8));

// if(Math.random()<0.5){
//     console.log("Hello");

// }
// else {
//     console.log("Bye");
// }

// Callback js 
// It is pass inseide the Function 

function products(a,b,c){
        return a*b*c;
}

function fun(x,y){
   console.log(x-y); // 70 - 5 = 65 
}
fun(products(2,5,7),5);  // 65 ans 