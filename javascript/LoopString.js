
// For Loop

// for(let i=1;i<=500;i++){
//     console.log("Hello World"); //5 times  execute 

// }
// console.log("Loop has ended");


let sum=0;
for(let i=1;i<=5;i++){
    sum=sum+i;
        
}
    console.log("sum is = : ", sum);



    // While loop
    let j=1;
    while(j<=5){
        console.log("Hello World");
        j++;

    }

    // Do while loop
    let k=1;
    do{
        console.log("hello");
        k++;

    }while(k<=5);


    // For of loop
    let str ="Helloworld";
    // calculate the length of string 
    let  length=0;


    for(let i of str){   // iterator = character 
        console.log("i",i);
        length++;


    }
console.log("Length of string is = : ", length); //10


// For In loop
let Student = {
    name:"Aman",
    Age:23,
    cgpa:7.5,
    Address:"Dehradun",
    ispass:true,

};
for(let key  in Student){
    
    console.log(  "key = ",key, " : value =" , Student[key])

}

// Print the all even number  from 0 to 100;

for(let num=0;num<=100;num++){
    // Even Numbers
    if(num%2==0)
        // For condition the Odd numbers 
    // if(num%2!===0) // Odd  number print only 1 to 100

    console.log(num);
}


// Game create 

let gameNum=25;
let userNum=prompt("Guess the Game number : ");
while(userNum!=gameNum){  // Note : !== then used when We are write the number if are string means such as  if "25" as write rather than 25 then the use of !==
     userNum=prompt("You entered wrong number :");

}
console.log("congratulations , you entered the right number : ");


// STRING IN JAVA SCRIPT 
// string is a sequence of character s to represent the text;
// 1.) Create String 
//  2 ways of sting create  1) Double quote
let str1 ="Dehradun" ;
console.log(str1);
// 2nd way single quote 
let str2 ='living'
console.log(str2);  
// Mehods or inbuilt function same means only one meaning of mehods and inbuilt function 
// Properties of String 
// 1) String length = total number of characters return  
// str1.length;  // It is behave of object


// String Indexing means we have print the single character print Of per string 

console.log(str1[0]);
console.log(str2[2]);

// Template Literals 
let obj = {
    item:"pen",
    price:10,

};
let output = `The cost of ${obj.item} is ${obj.price} rupees` ;
console.log(output);  


let specialString = `This is a templet litral `;
console.log( typeof specialString);

// Addition with using the template literals
let string =`this is a template literal ${1+2+3}`;
console.log(string );


// Print the next line  the console
let str3 = "Hello\tWorld" ; // \n Is Escape Character in Java Script Language
console.log(str3.length);


// String Mehods in Java Script 
//  methods in js We are not directly manipulate the string 

// Mehods = Methods is a block of code 
// These are built in Function to manipulate a string 
let str4 ="Hello Guys      ";
// 1)str.toUppercase()
console.log(str4.toUpperCase());

// .2) str.toLowerCase()  =>  we are the write  inside the camel case 
console.log(str4.toLowerCase());
// 3) Str.trim()  // Remove WhiteSpaces 
console.log(str4.trim());

// 4)str.slice(start , end?)
console.log(str4.slice(0,4));
// 4) str.concat
let str5 ="How Are You";
  let res =  str4+str5;//str4.concat(str5);
 console.log(res);
//  5) str.replace(searchVal, newVal)

console.log(str5.replace("A", "R"));
// 6) str.charAt(ind)
console.log(str5.charAt(0));
 

// Practice quetion 1 with string and loop 
//Que -> prompt the user to enter their full name generate a username for them based on the input start username with @ followed by thier full name and ending with the fullname length
// exp => user name ="Ankirawat", username should be "@Ankirawat07"

let fullname =prompt("enter the user name ");
let username ="@" + fullname + fullname.length;
console.log(username);




