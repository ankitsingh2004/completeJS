let num=10;
if(num%2===0){
    console.log(num, " is Even Number ");
}
else{
    console.log(num ,   "is Odd Number ");

}

// else-if statements = use for multiple value(if we are check the multiple value )
let mode="blue";
let color ;
if(mode==="dark"){
    color="black";

}
else if(mode=="blue"){
    color="blue";
}
else if(mode=="green"){
    color="green";

}
else{
    color ="White ";

}
console.log(color);


// Ternary Operator 
let agg =25;
let  result = agg>=18? "Adult": "not Adult";

console.log(result);

// alert = it is give the one time  popup 
// alert("hello");
// Prompt   = it is give the one time  popup and it is take the input from user

//  num =prompt("Enter the number ");
//  console.log(num);
//  let Name=prompt("enter the name  ");
//  console.log(Name);

// Write a code to chck the number is multiple of 5 or not 
let n =prompt("enter the number ");
if(n%5===0 ){
    console.log(n," is a  Multiple of 5 ");

}
else{
    console.log(n, " is not a  Multiple of 5 ");
}


// Students frades accoeding to their score 
let score =prompt("enter your score (0-100) ");
let grade;
if(score>=90 && score<=100){
    grade ="A";

}
else if(score>=70 &&score<80){
    grade="B";

}
else if(score>=60 &&score<70){
    grade="C";

}
else if(score>=50 &&score<60){
    grade="D"


}
else{
    grade="Fail";

}
console.log(grade);

 



 