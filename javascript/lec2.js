//   Arithmetic Operator
console.log("Arithmetic Operator"); 
let a =12;
let b=5;
console.log("a =",a, "And b=",b);
console.log("Addition a and b is =" , a+b);
console.log("Subtraction a and b is = :",a-b);
console.log("Multiplication a and b is = :" ,a*b);
console.log("Division a and b is  = ", a/b);
console.log("Remider is a and b =",a%b)
console.log("Power a and b is = :", a**b); // 12^5 =248832

// Increment and Decrement 
console.log("a++ = ",a++);  // a++ = 12  post increment 
console.log("a = ",a); // a= 13 
console.log("++a =",++a);  //++a = 14 pre increment 
console.log("a = ",a); //  a=14


console.log("b-- = ",b--);  // b--5
console.log("b = ",b); //  b=4
console.log("--b=",--b);  // --b = 3
console.log("b = ",b); // b =3




// Assignment Operator 
//   = ,+= ,-=, *=, %= , **=
console.log("Arithmetic Operator in Java Script ");
let x =8;
let y =4;
x+=4 ; //x=x+4  = 8+4 =12
console.log ("x =",x)

y-=1;  // means y=4-1; 
console.log("y = ",y);

x*=4;   // this means x is = 12*4 = 48 
console.log("X=",x);

y%=2;
console.log("remainder  of y is  = ",y);



// Comparision Operator 
// == , !=, ===   => equal to & type ,==!   => not equal to & type  > ,<,>=,<= 
let c=5;
let d=5; 
// true  or false 
console.log("5==5", c==d); //true 
console.log("5!= 5", c!=d);// false 
console.log("5===5",c===d); // strict verison  = check the datatypes   //true
console.log("5==!5", c!==d);//  false 
console.log("5> 5", c>d); //false 
console.log("5< 5", c<d); //false 
console.log("5>=5", c>=d); //true 
console.log("5<=5", c<=d); //true 

 
//  Logical operartor  &&,||, ! 
let m=4;
let n=3;

let cond1 =m>n;  // true 
let cond2=m==4; // true 
console.log("cond1 && cond2  = ",cond1 && cond2 );  //true ans  true =true
console.log("cond1 || cond2 = ", cond1 || cond2 ); // true ans true = true , false ans false =false 
console.log("m ! n", m != n); // true = false and false = true // true 



// Conditinal Statement 
// let AGE =25;

// if (AGE>= 18 ){
//      console.log("You can Vote Or Adult ");
// }

// if (AGE<18) {
//        console.log(" you can note vote or you are minor  ");
// }

let mode = "Dark";
let color;
if(mode==="Dark"){
    color="Black" ; 
}
if(mode==="Light"){
    color="white";

}
console.log(color);  // Black 


// if else condition
let mod ="red";
let colors;
if(mod==="red"){
    colors= "GREEN";

}
else{
    colors="White";

}
console.log(colors);



for (let i=1;i<=100;i++){
    console.log(`${i}. Habbebe \n`);
}


// operator
console.log(1<2<3); //true  because 1<2 is true means (1) then true<3 means 1<3 is true
console.log(3>2>1); //false  because 3>2 is true means  1 then 1  for true and 0 for false  same as 1> 1 it is false so result is false 
