// Array inseide  map filter reduce 
// let arr =[1,7,6,3,8];
// console.log(arr);
// let brr=[];
// for(const ele of arr){
//     // brr.push(ele*2); //multiply with two
//     brr.push(ele*ele); // square of the number 

// }
// console.log(brr);

// let arr =[1,-7,-6,-3,8];
// console.log(arr);
// let brr=[];
// for(const ele of arr){
//     // brr.push(ele*2); //multiply with two
//     brr.push(Math.abs(ele)); // square of the number 

// }
// console.log(brr);

// let arr =[1,7,6,3,8];
// console.log(arr);
// let brr=arr.map(function(ele){
// return ele*ele*ele;
// });
// console.log(brr);

// Arrow Function 
// let arr =[1,7,6,3,8];
// console.log(arr);
// let brr=arr.map((ele)=>{
// return ele*ele*ele;
// });
// console.log(brr);

// let arr =[1,7,6,3,8];
// console.log(arr);
// // arr=arr.map((ele)=>ele*2);
// // console.log(arr);

// // 4 method map initialize 
// function add10(ele){
//     return ele+10;
// }

// let arr= [1,-6,-3,8];
// console.log(arr);
// arr= arr.map(add10);
// console.log(arr);

// arr = arr.map(function(ele){
//     return ele * ele;

// });
// console.log(arr);
// arr= arr.map((ele)=>{
//     return ele*10;

// });

// console.log(arr);
// arr = arr.map(ele=>ele*2);
//     console.log(arr);



// Filter 
// function fun(ele){
//     if(ele%2!=0) return true;
//     else return false;

// }
// let arr =[1,9,2,7,4,5,6,2,8];
// console.log(arr);
// arr =arr.filter(fun);
// console.log(arr);

// let arr =[1,2,4,3,6,7,8,9,4];
// console.log(arr);
// arr = arr.filter((ele)=>{
//     if(ele%2==0) return true;
//     else return false;

// });
// console.log(arr);
// arr = arr.filter((ele)=>{
//     if(ele<5) return true;  //2 4 4  filter out 
//     else return false;

// });
// console.log(arr);


// Reduce 
// let arr= [1,9,2,7,4,5,6,2,8];
// console.log(arr);
// let x= arr.reduce(function(a,b){
//     return a+b; //a ans will be come in the 44 

// });
// console.log(x);

// Multiplication 
// let arr= [1,7,8,5,4,6,7,8,3];
// console.log(arr);
// let x= arr.reduce(function(a,b){
//     return a*b;
// });
// console.log(x);

// Sort
// let arr= [1,7,8,9,6,5,4,7,8,2];
// console.log(arr);
// arr= arr.sort();
// console.log(arr);

// custom sort  decreasing order sort 
// let arr= [12,3,4,5,6,7,8];
// console.log(arr);
//  arr = arr.sort(function(a,b){
//     return b-a;

//  });
//  console.log(arr);

// let arr= [12,-3,-4,5,6,7,8];
// console.log(arr);
//  arr = arr.sort();
//     console.log(arr);  // it is not in the sorting then we are used the custome order ans -3 -4 12 5 6 7 8 it is not right sorting 

let arr= [12,-3,-4,5,6,7,8];
console.log(arr);
arr = arr.sort((a,b)=> a-b);
console.log(arr); // it is give Actual sorting in the assending order 

