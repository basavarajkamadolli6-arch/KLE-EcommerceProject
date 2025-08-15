
// loops

// for loop

let arr = [2,4,6,8,10];
// for(let i = 1; i <=arr.length;i++){
//     console.log(i*2);
// }

// for-of
// for(let i of arr){
//     console.log(i*2)
// }

// for in
let obj = {
    name:"Basu",
    age:19,
    favColor: "Red",
    address: "Haveri"
}
for(let i in obj){
    // console.log(i); //keys

    // console.log(obj.i) //undefined
    console.log(obj[i]); //values
}