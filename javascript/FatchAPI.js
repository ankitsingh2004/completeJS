// const URL ="https://cat-fact.herokuapp.com/facts";
// const getFacts =async ()=>{
//     console.log("Getting data....");
//     let response = await fetch(URL); // here response is an Object because its inside a Prototype

//     // console.log(response.status);  // Status = 200 means okSuccessfully respose get
// // Meaning of the Status =>client’s request to a server
// console.log(response); // this is a JSON
// // JSON(*) method
// let data =await response.json();
// console.log(data); // this is an array of objects this is usable data

// };
// // call the fun getFacts();
// getFacts();

// call the API using the fatch API
// json
const URL = "https://cat-fact.herokuapp.com/facts";

const factPara = document.querySelector("#fact"); // DOM Used to select the element in the HTML file
const btn = document.querySelector("#btn");

//  It is a much simple and easier to read  As compared to the promise chain
const getFacts = async () => {
  console.log("Getting data....");
  let response = await fetch(URL); // here response is an Object because its inside a Prototype

  // console.log(response.status);  // Status = 200 means okSuccessfully respose get
  // Meaning of the Status =>client’s request to a server
  console.log(response); // this is a JSON
  // JSON(*) method
  let data = await response.json();

  factPara.innerText = data[0].text; // used  for print the text in the html file.

  // console.log(data[0].text); // this is an array of objects this is usable data
};
// call the fun getFacts();
// getFacts();
// this is the actual data => return from the API
// Output Owning a cat can reduce the risk of stroke and heart attack by a third.

//   Inside the button click event listener we will call the function getFacts()
btn.addEventListener("click", getFacts);





