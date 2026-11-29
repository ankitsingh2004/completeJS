

// // let btn1=document.querySelector("#btn1"); // Access from the Html file button section it is a Id selector then we used the # symbol 
// // btn1.onclick = () =>{
// //     console.log("btn1 was clicked ");
// //     let a=25;
// //     a++
// //     console.log(a);

// // };

// // let div =document.querySelector("div");
// // div.onmouseover=()=>{
// //     console.log("you are inside the div");

// // };


// // Event object  => It is a special object that has details the event. means which type event such as => click, mouseover, mouseout etc.
// // let btn1 =document.querySelector("#btn1");
// // btn1.onclick =(evt) =>{
// //     console.log(evt);
// //     console.log(evt.type);
// //     console.log(evt.target);
// //     console.log(evt.clientX ,evt.clientY);


// // };
  
// // let div =document.querySelector("div");
// // div.onmouseover=(evt)=>{
// //     console.log(evt);
// //     console.log(evt.type);
// //     console.log(evt.target);
// //     console.log(evt.clientX ,evt.clientY);


// // };



// //Event Listerns => we have multiple event access from the use of event lisners 

// // btn1.addEventListener("click",()=>{
// //     console.log("button1 was clicked ");
// //     });

    
// // btn1.addEventListener("click",()=>{
// //     console.log("button1 was clicked  => handler2");

// //     });
    
// // btn1.addEventListener("click",()=>{
// //     console.log("button1 was clicked => handler3 ");

// //     });



// // // We are also used  the event object in Event Listener
// // btn1.addEventListener("click",(evt)=>{
// //     console.log("button1 was clicked ");
// //     console.log(evt);
// //         console.log(evt.type);
// //         console.log(evt.target);
// //     });


   
// // Remmove the event listener

// let btn1=document.querySelector("#btn1");
// btn1.addEventListener("click",()=>{
//     console.log("button1 was clicked - handler1 ");
//     });

    
// btn1.addEventListener("click",()=>{
//     console.log("button1 was clicked  - handler2");

//     });  



//     const handler3=()=>{
//         console.log("button1 was clicked - handler3");
//     };

//     btn1.addEventListener("click",handler3);

    
        
//     btn1.addEventListener("click",()=>{
//         console.log("button1 was clicked  - handler4");
    
//         });   

//      // Remmove the event listener
//         btn1.removeEventListener("click",handler3);


    



        // Practice     Question 
        // create a toggle button than changes the screen to dark-mode when clicked and right mode 
// jb hm Ek stare se dusre state mai jate hain or dubara click krne pr wapas usi state pr aa jate hain use ham toggle kehte hain 


let modebtn =document.querySelector("#mode");

let body = document.querySelector("body");

let curMode="light"; //Dark

modebtn.addEventListener("click" , () =>{
    if(curMode ==="light"){
        curMode="dark";
        // document.querySelector("body").style.backgroundColor="black";  // 1st way // Remember always in backgroundColor color of the first later always Capital letter  
     
    body.classList.add("dark");
    body.classList.remove("light");


    }else{
        curMode="light";

        // document.querySelector("body").style.backgroundColor="White";
        body.classList.add("light");
        body.classList.remove("dark");

    }
console.log(curMode);

});