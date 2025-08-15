
// let heading = document.getElementById('special');

// // console.log(document);
// // console.log(heading);

// heading.style.color = "red";

// // class selector

// let sameclass = document.getElementsByClassName("same");
// console.log(sameclass);

// sameclass[0].style.fontsize = "50px";
// sameclass[1].style.backgroundColor = "yellow";

// let section = document.getElementsByTagName("section")
// console.log(section);
// section[0].style.color = "blue";

// queryselector

// let heading = document.querySelector("#special");
// heading.style.fontsize = "60px";

// // let sameclass = document.querySelector(".same");
// // sameclass.style.backgroundColor = "Lightblue";

// let sameclass = document.querySelectorAll(".same");
// console.log(sameclass);

// sameclass.forEach((item)=>{
//     item.style.color = "orange";
// })

// innerHTML
let heading = document.querySelector("#special");

heading.innerHTML = "Hii Iam BASAVARAJ"

let unOrder = document.querySelector("#list");

// create element
let li = document.createElement("li");
// adding content in element
li.innerHTML = "item list 1";
// adding this element in parent
unOrder.appendChild(li);