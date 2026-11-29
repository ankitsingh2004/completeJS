// // console.log("Hello");
// // alert("Graphic Era University ");

// // Window browser  => It is a browers's object (not javascript ) & is automatically created by browser.
// console.log(window); // All the object  of the window  show in the console 
// // Console.log is also  the part of the window object 
// // window.alert("hello")

// // DOM = Document object model => 
//     // How the access the html in java script 
// console.dir(document.body);
// document.body.childNodes[3].innerText="abcd";


// // DOM  Manipulation 
// // 1 Selecting with id
// // var head = document.getElementById("heading"); // Heading is the Id name 
// // console.dir(head);
  
// // 2 Selecting with class 
// // let clas =document.getElementsByClassName("myclass");
// // console.dir(clas);

// // Selecting with Tag 
// // let para =document.getElementsByTagName("p");
// // console.dir(para);

// // Query Selector  => inside the query selector we pass the id class and tag

// // var element= document.querySelectorAll("p");
// // console.dir(element);

// // console.dir(document.body.firstChild);
// // document.querySelector("div");

// // Inner Text 
// var div = document.querySelector("div");
// console.dir(div);
// // div.innerText
// // div.textContent
// // div.innerHTML; // we will write this query in console 



// // Let's Practice
// // Que=> Create a h2 heading element with text -"Hello Javascript ". Append "from Apna College students" To this text using Java Script 

// For addining the something we are use the Selector query property selector 
// let h2 = document.querySelector("h2");
// // ANd  we are chage something then we are use the properties if innerText 
// console.dir(h2);


// h2.innerText = h2.innerText + " From Apna College Students";  //  Concatenate the two string 

// // Create the divs with  common class name "box" . Access them & Add some unique text to each of them .

// let divs= document.querySelectorAll(".box")
// // console.dir(divs);
// // Only Individual Div  Access 
// // console.dir(divs[0]);
// // we are change the something in inside the Divs;
// // For Begginers 
// // using Java Script Use 


// let idx=1;
// for (div of divs){ //  For of loop used in this section 
// div.innerText = `new unique value ${idx}`;  // we are used the String intepulation =>"Interpolation" ka matlab hota hai "do ya zyada values ke beech mein naye values ko estimate 
//                                             // karna ya nikaalna." Ye method tab use hota hai jab aapke paas kuch known values ya points hote hain aur unke beech ki unknown values ko predict ya estimate karna hota hai.
// idx++;


// }
// divs[0].innerText="New Unique Value 1";
// divs[1].innerText="New Unique Value 2";
// divs[2].innerText="New Unique Value 3";


// Attribute  
// let div = document.querySelector("div");
// console.log(div);
// getattribute(attr)
// let id = div.getAttribute("id");
// console.log(id);
// let name = div.getAttribute("name");
// console.log(name);

// // setAttribute(attr.value) =>  To set the attribute 
// let para= document.querySelector("p");
// console.log(para.setAttribute("class","newclass")); // we can change the class name of the paragraph element use of the setAttribute

// Style 
// Node.style 
// let div =document.querySelector("div");
// div.style.backgroundColor ="red";
// div.style.backgroundColor ="purple";
// div.style.fontSize="26px";
// div.innerText="Hello";  // Change the text when inside the div container or box 

// // Visibility Hidden 
// // div.style.visibility="hidden"; //  Means we are remove the element from the screen  using of the style  Visibility 


// // Insert Element=> means (Add the new element in the the code ) let el =document.createElement("div")
// // example
// let newBtn =document.createElement("button");
// newBtn.innerText="click me";
// console.log(newBtn);
// console.log(newBtn.innerText);



// // we have four method for the insert 
// // 1)Node.append(el)//Adds at the end of the node(inside)
// let div = document.querySelector("div");
// // div.append(newBtn);
// // div.prepend(newBtn); // adds at the start of the node (inside)
// // div.before(newBtn); // node.before= > here node is a DIV and before its same used (adds before the node(outside))
// div.after(newBtn); // adds after the node (outside)



// let newheading=document.createElement("h1");
// newheading.innerHTML="<i> Hi, I am new !</>";
// document.querySelector("body").prepend(newheading);

// // Delete Element 
// // Node.remove()// Remove the Node 
// let para=document.querySelector("p");
// para.remove(); // delete the para
// // Append Child
// // Remove child study  from MDN website

    // Only solve used in java script Let's Practice 
    // Que => Give a new button element . Give it a text "click me" background color of red & text color of white 
    // insert the button as the first element inside the body tag.Give
let newButton= document.createElement("button");
newButton.innerText="click me ";
newButton.style.backgroundColor="red";
newButton.style.color="white";
document.querySelector("body").prepend(newButton);


// // Qs. 2 => Create a <p> tag in html, give it a class & some styling.
// Now create a new class in CSS and try to append this class to the <p> element.
// Did you notice, how you overwrite the class name when you add a new one?
// Solve this problem using classList.
// let para =document.querySelector("p"); // class is a attribute 
// // class classList=> class list it is is a collection of class attributes of the element 

// para.classlist.remove("p");
// para.classlist.add("newclass"); // it is used only console screen shown

