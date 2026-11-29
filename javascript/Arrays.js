// //Array = array is a collection of items

// Array is a method of stored information ( linear method)
// create arrays 

// let marks1 =98;
// let marks2 =97;
// let marks3 =95;
// let marks4 =96;
// console.log(marks1);
// console.log(marks2);
// console.log(marks3);
// console.log(marks4);/


// This is Lengthy method 
let marks = {
    stu1:97,
    stu2:96,
    stu3:95,
    stu4:90

};
console.log(marks);
let mark =  [96,98,94,95,90];
console.log("Marks is =", mark);
console.log(mark[0]);

console.log(mark.length);  // Length is the property inside the Array.




let heros=["Ironman","Hulk","Batman","Thor"];
console.log(heros);
 
// We are write the array with string , boolean and integer Simalteniously used

let info=["rahul", 86,"Delhi"];
console.log(info);

// looping over an array
// (1) FOR LOOP 

// for(let i=0;i<heros.length;i++){
//     console.log(heros[i]);
    
// }
//(2)  For of loop used in array 
for(let hero of heros ){
    console.log(hero);
}

let cities =["Delhi","Pune","Mumbai","Hyderabad","Gurgaon"];
for(let city of cities ){
    console.log(city.toUpperCase());

}


// Let's Practice 
// Que => For a given array with marks of students->[85,97,44,37,76,60]  find the average marks of the entire class 
let Marks = [85,97,44,37,76,60]
let sum=0;
for(let value of Marks){
    sum += value; // this is (+=)  Assignment Operator 

}
let avg = sum / Marks.length;

console.log(`Average marks of the class = ${avg} `); // used the template litral in this Solution 


// Que = 2 For a given array with prices of 5 items ->[250,645,300,900,50] all items have an offer of 10% on them change the array to store the final price after applying offer 
let items =[250,645,300,900,50];

for(let i=0;i<items.length;i++){
    let offer =items[i] /10;
    items[i]-=offer;
}
console.log(items);


// Methods in Array 
// (1) Push()  = add to end 
// (2) Pop()  = delete from end & return 
// (3) toString()  = converts array to string 


// Note = all the method of array start with Small alphabet 

let fooditems = ["Potato","Apple","Litchi","Tomato"];
console.log("Before Push the food items",fooditems);
fooditems.push("chips","burger","Paneer");
console.log("After push the fooditems ",fooditems);
 let deleitem =fooditems.pop();
console.log(deleitem);

// tostring = convert array to string 
console.log(fooditems.toString());



//  Concate 
let marvel_heroes = ["thor","spiderman","Ironman"];
let dc_heroes =["Superman","Batman"];

 let hero = marvel_heroes.concat(dc_heroes);
 console.log("After concatnation the array is =  ", hero);

// Unshift 
marvel_heroes.unshift("antMan");
console.log(marvel_heroes);


// Shift 
console.log( dc_heroes);

dc_heroes.shift();
console.log("deleted value is = ", dc_heroes);

// Slice method 
console.log("Before slice ", marvel_heroes);
console.log(marvel_heroes.slice(1));

// Splice method 
let array =[1,2,3,4,5,6,7];
// array.splice(2,2,101,102);
// Add element 
array.splice(2,0,101);
// remove the array 
array.splice(3,1);
console.log(array);


// Que =>3 create an array to store the companies->"Bloomberg", "Microsoft","Uber ", "Googel", "IBM","Netflix";
/*a.) Remove the first company from an array
b) Remove the Uber & add Ola in its Place 
c ) Add Amazon At the end */

let Companies =["Bloomberg", "Microsoft","Uber ", "Googel", "IBM","Netflix"];
console.log("All The Companies are = ", Companies );
Companies .splice(0,1);
console.log("After remove the first company from an array " , Companies );
Companies .splice(1,1,"Ola");
console.log("AFTER Remove the Uber & add Ola in its Place" , Companies );
Companies .splice(5,0,"Amazon");
console.log("Add Amazon At the end  " ,Companies );




//  Swap two nmbers 
let a=10;
let b=20;
console.log("The value a is = ",a);
console.log("The value b is = ",b);
a=a+b;
b=a-b;
a=a-b;
console.log("after swap the value a and b\n ",a,b);
 