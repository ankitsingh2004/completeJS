// It's html file name is JavaBasicVartoArray.html

// const student = {
//     Name :"Ankit Rawat ", // Name is a property
//     marks :85,
//     RollNo : 12,
//     // define the method
//     printMarks: function(){
//         console.log("marks is = ", this.mark); // student.marks()
//     }
// }

// Confirm function  in java script

// if (confirm("Are you sure you want to delete this item?")) {
//     // If OK is clicked, proceed with deletion
//     console.log("Item deleted");
// } else {
//     // If Cancel is clicked, stop the action
//     console.log("Action canceled");
// }

// Prototype in Java script

// const employee={  // employee is a  class
//     calTax() {
//     console.log("Tax  rate is 10%");

// }
// };
// // employee.calTax();
// const karanArjun ={
//     salary:50000,
//     calTax(){
//         console.log("Tax rate is 20% ");

//     }
// };

// karanArjun.__proto__ = employee;

// Class in Java script
// class car{
//     start(){
//         console.log("started..");

//     }
//     stop(){
//         console.log("Stopped");

//     }
//     setBrand(brand){
//         this.brand=brand; // property of object

//     }
// };
// let car1 = new car(); // crate the object  blueprint of class
// // car1.start();
// car1.setBrand("Fortuner");
// // car1.stop();
// // let car2 =new car();
// // car2.start();

// Javascript create the constructor automatically  => constuctor is a method
// for example

// class toyota {
//   constructor(brand,mileage) {  // Initilize

//     console.log("creating a  new object ");
//     this.brand=brand;
//     this.mileage=mileage;

//   }
//   start() {
//     console.log("Started... ");
//   }
//   stop() {
//     console.log("stopped..");
//   }
//   setBrand(brand) {
//     this.brand = brand; // peoperty of brand
//   }
// }
// let Fortuner = new toyota("Fortuner",12); //constructor
// console.log(Fortuner);

// let lexus = new toyota("lexus",10); // constructor call both the object
// console.log(lexus);



// Inheritance in java script
// Inheritance is passing dowwn properties and methods from parent class to child class

// class parent {
//   hello() {
//     console.log("hello I am learning Java script by Sharadha didi.");
//   }
// }
// class child extends parent {} // In programming inside the repetition is very bad thing
// // Threfore reduce the repetition we are using the Object oriented programming concepts

// let obj = new child(); // exist through the inhertitance => here works the  Inheritance

// Better Example

//  Whos extends => child class
// class person{
//     constructor(){
//        this.species="hello homosapiens";

//     }
//     eat(){
//         console.log("eat");

//     }
//     sleep(){
//         console.log("Sleep");

//     }
//     work(){
//         console.log("Do Nothing");

//     }
// }
// class Engineer extends person{
//     work(){
//         console.log("solve the problems , Build something ");
//     }
// }
// class Doctor extends person{
//     work(){
//         console.log("Treat patients");
//     }
// }
// // If child and parent have same method .childs method be  used METHOD OVERRIDE
// // OVERIDING MEANS => Kisi dusri chijh ko cover kr lena

// let mohanobj =new Engineer();  // acess will be child class function
// let jatinobj =new Doctor();
// let P1 =new person();
//  console.log(P1);



//  Super Keyword in Javascript
// // // super keyword is used to call the constructor of its parent class to access the parent's properties and Methods.

// class person {
//   constructor(name) {
//     console.log("enter parent constructor ");
//     this.species = "hello homosapiens";
//     this.name=name;
//   }
//   eat() {
//     console.log("eat");
//   }
// }

// class Engineer extends person {
//   constructor(name) {
//     // First call the super constructor
//     // console.log("enter child constructo ");
//     super(name); // to invoke parent class constructor  , this is super key word used the constructor we are try to the Call the parent class constructor

//     //constructor ke andar  this ko use karne se pehle ya phir exit krne se pehle hm super function ko call karte hain
//   }
//   work() {
//     super.eat(); // first run the eat function and after that run the work function

//     console.log("solve the problems , Build something ");
//   }
// }
// engobj = new Engineer("Chemical Branch");
// console.log(engobj);
// console.log(engobj.work());

// // function addnum(n1,n2){
//     return n1+n2;

// }
// console.log(addnum(2,1));

// Let's Practice

// Qs1. You are creating a website for your college. Create a class User with 2 properties, name &
// email. It also has a method called viewData( ) that allows user to view website data.

// let DATA ="Secret Information ";
// class User{
//     constructor(name , email){
//         this.name =name;
//         this.email=email;

//     }
//     viewData(){
//         console.log("data =",DATA);
//         }
// };
// //here  we are the different different user object or create the user  differentmultiple object create

// let stud1 =new User("Rahul", "rahul@123email.com");
// let std2 = new User("Aman","Aman@123email.com");

// let teacher =new User("Dean", "dean@gehu.com");



//Qs2. Create a new class called Admin which inherits from User. Add a new method called
// editData to Admin that allows it to edit website data

// let DATA = "Secret Information ";
// class User {  // Parent class
//   constructor(name, email) {  // Parent constuctor
//     this.name = name;
//     this.email = email;
//   }
//   viewData() {
//     console.log("data =", DATA);
//   }
// }

// we are try the dipict using classes and objects

// class Admin extends User { // Child Class
//     // when we are create the child class we are need to call the parent class constructor using super()
// //     constructor(name , email){

//     super(name,email);

//     }
//     editData(){
//         DATA = "some new Value ";

//     }
// }
// //here  we are the different different user object or create the user  different multiple object create
// let stud1 = new User("Rahul", "rahul@123email.com");
// let std2 = new User("Aman", "Aman@123email.com");
// let teacher = new User("Dean", "dean@gehu.com");

// let admin1 =new Admin("admin", "admin@college.com"); // innformation process karne ke  liye hame ek constructor chayiye hota hai

// console.log(stud1);

// console.log(std2);
// console.log(admin1);
// console.log(admin1.editData());

// console.log(DATA);


//Error Handling in java script
// Error example
let a=20;
let b=30;
console.log("Addition is = ", a+b);
console.log("Subtraction is = ", a-b);
// console.log("addition is = ",a+c);
// here we are getting the error because we are not define the variable c
// orr iss error ko solve karne ke liye hame try catch block use karna hoga 

 // console.log("addition is = ",a+c); //here we are use the eroor handling using try catch block
 
try { // try is a keyword that is used to handle the error
    console.log("addition is = ",a+c); //error
} catch(err){ // inside the catch block we are catch the error ,  to handle are error 
// err is a error argument that is passed to the catch block 
console.log(err);

}
console.log("Division is = ", a/b);
console.log("modula is = ", a%b);


// // if some error occure in the code then we are need to handle the error using try catch block.