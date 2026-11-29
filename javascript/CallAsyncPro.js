// Syncronous in js => means code runs in the particular sequence in the programming

// console.log("one");
// console.log("two");
// console.log("three");

// // Asynchronous
// function hello(){
//     console.log("hello")
// }
// setTimeout(hello,4000);  // ( after 4sec=> 4000ms print the hello in console ) timeout mili second => 2 sec =2000 mili second ( setTimeout is a function in ava script  , it is execute anyone function

// we are create the arrow functio  rather than above fun
// console.log("one");
// console.log("two");
// console.log("three");
// setTimeout( ()=>{
//     console.log("hello");

// }, 4000);
// // This is not wait the 4sec four and five it is print the same time when above one and two condition will be print
// console.log("four");
// console.log("five");

// CallBacks in java script => A callback is a function passed as an argumnet function
// // it is using the Syncronous
// function sum(a,b){
//     console.log(a+b);

// }
// function calculator(a,b,sumCallback){
//     sumCallback(a,b);

// }

// // calculator(1,2, sum); // it is not call  as a function sum  . it is only call without function sum() x
// calculator(1,2, (a,b) => {
//     console.log(a+b);

// });

// // we are same thing using the timeout function
// const hello =() =>{
//     console.log("Hello");
// };
// setTimeout(hello,3000);

// callback good example
// function greet(name, callback) {
//     console.log(`Hello, ${name}!`);
//     callback();
// }

// function sayGoodbye() {
//     console.log("Goodbye!");
// }

// greet("Ankit", sayGoodbye);

// Callback hell
// function getData(dataId, getNextData){
//     setTimeout(() =>{
//         console.log("data",dataId);
//         if(getNextData){
//             getNextData();
//         }

// }, 2000);
// }
// getData(1,() =>{
//     getData(2)  // Arrow  function it is not immediate execution it is a function means function inside the function => this is  Callback

// });

// Promises in Javascript
// Promises is for "Eventual" completion of task it is an object iit is a solution to callback hell

// let promise = new Promise((resolve, reject)=>{
//     console.log("I am a Promise");
//      resolve("success"); // It is create java script automsticslly
//     reject("some error Ocupied "); // It is Automatically  create in javascript

// });

// Pending
// function getData(dataId, getNextData){ // Assume it is a A API and API not return a data api return a new promise
//        return new Promise((resolve,reject)=>{

//     setTimeout(() =>{
//             console.log("data",dataId);
//             resolve("success");
//             if(getNextData){
//                 getNextData();
//             }

//     }, 5000);
//     });
// }

// // Rejectd
// function getData(dataId, getNextData){ // Assume it is a A API and API not return a data api return a new promise
//     return new Promise((resolve,reject)=>{

//  setTimeout(() =>{
//          reject("error");
//          if(getNextData){
//              getNextData();
//          }

//  }, 5000);
//  });
// }


// So to use the Promise we have two function uses 

// .then() and .catch()


// const getPromise = () => {
//   // What does the getPromise => Getpromise  sends a new promise and lets assume
//   return new Promise((resolve, reject) => {
//     console.log("I am a Promise ");
//     resolve("Success");  //success is thst result jise hamne resolve kiya tha
//     // reject("Network error");
//   });
// };
// let promise = getPromise(); // agar promise resolve ho jaye then the use of te Then promise
// promise.then((res) => {  // jiss function ko ham use karte hain us function keander automatically Ek parameter  aata hai jisko ham yanha pr result keh  sakte hain or catch ke andar error keh sakte hai this is a parameter
//   console.log("Promise Fulfilled",res);
// });

// promise.catch((err) => {
//     console.log("Promise Rejected",err);
// });


// Promise Chain in js


//  We are the promise chain in js when we have multiple promise and we want to execute them.

// This is the Asyncronous function 1 
// function asyncFunc1(){ // This is 1st API 
//     return new Promise ((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("Data1"); // this is run after 4 sec 
//             resolve("Success");

//         },4000);
//     });
// }


// // This is the first Asynccronous function two
// function asyncFunc2(){ // This is 2ND API 
//     return new Promise ((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("Data2"); 
//             resolve("Success");

//         },6000); // AFTER 6 SEC RUN THE CODE 
//     });
// }


// // Now we are call the  asyncronous  function 
// console.log("Fatching data1..."); //fatching means => getting the data 
// let p1 =asyncFunc1(); // we have the promise return but yet the promise is UNFULLFILED OR PENING 
// p1.then((res)=>{  
//     console.log("Fatching data2...");
//     let p2 =asyncFunc2();
//     // HERE IS THE PROBLEM BECAUSE BOTH THE DATA RUN SAME TIME BUT WE WANT TO CAHNGE THE ORDER OF THE DATA THEN WE ARE USED THE PROMISE CHAIN 
//      p2.then((res)=>{
//      });
// });


//PROMISE CHAINING SIMPLE EXAMPLE 
// function getData(dataid){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataid);
//             resolve("success");
//         },2000);

//     });
// }
// console.log("Getting data1..");
// getData(1)
// .then((res)=>{
//     console.log("Getting data2..");
//     return getData(2);
// })
// .then((res)=>{
//     console.log("Getting data3..");
//     return getData(3);
// })
// .then((res)=>{
//     console.log("Getting data4..");
//     return getData(4);

// });


// Async -Await 

// async function hello(){ // it is  return the hello asyncronous with the promises => it is automaticlly return the promises if we are use the asyn keyword in the used 
//     console.log("Hello Asynchronous ");

// }
// hello(); // call

// Await => kisi chijh  ka wait krna 
// Await function ka use ham only async function ke inside hii use kr sakte hain ham isse normaly use nhi kr sakte  hain 


// Assume we have  a API And it is return a new promise 
// This is a simple example 
// function API(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("Weather data");
//             resolve("200"); // 200 means Successfully the API resolve 
//         },2000); //2 second delay 
//     });
// }
// // Await function run with the Async keyword
// async function getWheatherData(){
//     await API(); // inside async we can use the await function or keyword

// }

// 2nd example of await  keyword 
function getData(dataid){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("data",dataid); 
            resolve("success");
        },2000);

    });
}
// async function getalldata(){
    // If we want to the directly call the async function then we are use the IIFE 
(async function (){ // only one time used the IIFE (imidiatly ) iife full form is Immediately Invoked Function Expression

    console.log("Getting data1 ");
    await getData(1);  // call with id 1 
   
    console.log("Getting data1 ");
     await getData(2);
   
})();