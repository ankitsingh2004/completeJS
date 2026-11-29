// Function is a block of code that perform a specific task
//function can takes argument/ parameter and return the value
function myfun(){
    console.log("Welcome to my profile");
    console.log("I am learning Java Script");
    
}
myfun();

// function sum(x,y){
//     // local variable = => scope means  ( wo variable kanha the valuable hai)   when the funtion inside this block of code  is executed the variable is created in  the memory and destroyed once the function is executed 
// // Function Parameters = like local variables of function and  till the avilable   block scope 
//     s= x+y;
//     return s;

// }
//  let val = sum(1000,207686); //call the function

// console.log("Sum is = ",val);
  


//Arrow function
// Addition 
function sum(a,b){
    return a+b;

}
// Modern Java script 
const arrowsum = (a,b)=>{
    console.log(a+b);


};  


// multiplication Function 
function mul(a,b){
return a*b;


}
// Arro Multiplication Function 
const arrowmul=(a,b) =>{
    console.log(a*b);
};
arrowsum(10,34);
arrowmul(4,5);


// Without any Argument  arrow function 
const printhello=()=>{
    console.log("Hello  world ");

};
printhello();

// Que  Create a function using the "function" keyword that takes a string as an argument and retruns the number of vowels in the string 
function countvowels(str){
    let count =0 ;
    for(const char of str){
        if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u"){
            count++;

        }
    }
    console.log(count);

}
countvowels("ankit");

// Create an arrow funtion to perform the same task 

const countVow =(str) =>{
    let count=0;
    for(const char of str){
        if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u"){
            count++;

        }
    }
    console.log(count);
    }

    countVow("aeioukiri"); // Output = 7


    // Methods of Function
    let arr=["delhi","mubai","chenai"];
    arr.forEach((val,idx,arr)=>{
        console.log(val.toUpperCase(), idx,arr);
    });

    // Que for a given array of number print the square of each value using the for each loop
    let nums=[1,2,3,4,5];
    nums.forEach((nums)=>{
        console.log(nums*nums);//or num**2
    });

    // Some more Array  method 
    //1) Map =map is very similar to forEach but Minor difference the both Map gives are the new array returns ;

let newArr = nums =[1,2,3,4,5];
nums.map((val)=>{
    return val* 2;

});
console.log(newArr);

// Filter method 

let Arr=[1,2,3,4,5];
let evenArr=Arr.filter((val)=>{
    return val%2==0;

});
console.log(evenArr);

// Reduce method
// performs some operation and reduce the array to a single value . it returns that single value 
let ARR =[1,2,3,4];
const output =ARR.reduce((res,cur)=>{ // we are write the prev if we are find the maximum element 
    return res + cur;
    // If we are find the maximum number then 
    // return prev >cur? prev:cur;

});
console.log(output);

// Que We are given an Array of  marks of students filter out of the marks of students that scored 90+.
let marks =[90,94,95,98,99,45,67,87,78];
let topers =marks.filter((val)=>{
    return val>90;

});
console.log(topers);

/*Take a number n as input from user create an array of numbers from 1 to n 
use the reduce method to calculate sum of all numbers in the array 
use the reduce method to calculate product of all numbers in the array*/
let  n =prompt("enter the number");
let aarr=[];

for(let i=1;i<=n;i++){
    aarr[i-1]=i;//1(0),2(1),3(2),4(3)

}
console.log(aarr);
let summ = aarr.reduce((ress,curr)=>{
    return ress + curr;


});
console.log(summ);
// 2 use the reduce method to calculate product of all numbers in the array*/

 
let  num=prompt("enter the number");
let aar=[];

for(let i=1;i<=n;i++){
    aar[i-1]=i;//1(0),2(1),3(2),4(3)

}
console.log(aarr);
let Factorial = aarr.reduce((re,cu)=>{
    return re * cu;


});
console.log(Factorial);

