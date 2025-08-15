
// array method

// push()

// let ans = arr = [1,2,3,4,5,6];
// console.log(arr);

// arr.push(7,"Sachin",true);
// console.log(arr);
// console.log(ans)

// pop

// let ans = arr.pop();
// console.log(arr)
// console.log(ans)

// splice

// arr.splice(2,4,"BASAVARAJ",true,8)
// console.log(arr)

// let var and const

// let
// let a;
// a=10;


// // let a = 20; //not possible
// a="BASAVARAJ"
// console.log(a);

// var

// var b;
// b = 10;
// var b = 20;
// b = true
// console.log(b);

// const

// const c=10;
// // constc=20;
// // c = "SACHIN"
// console.log(c);


// weekly type
// let a = 10;
// a = "BASAVARAJ";
// a = true;

// dynamically type

// synchronus

// single threaded

// hoisting

// console.log(a);

// var a = 10;
// var b=20;
// console.log(a);

// FOR-EACH() METHOD

let arr = [2,4,6,8,10];

// arr.forEach(function (item,index){
//     console.log(item*2)
// })

// Map() method
// let newArr=arr.map((item,index)=>{
//     return(`${index}: ${item*2}`);
// })

// console.log(arr); //original array
// console.log(newArr); //new array

// filter() method
let newfilter = arr.filter((item,index)=>{
    if(item > 5){
        console.log(item);
        return true;
    }
    return false;
})
console.log(newfilter);