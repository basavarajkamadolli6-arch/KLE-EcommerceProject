
// synchronous

// console.log('start');
// console.log('middle');
// console.log('end');

// asynchronus
// console.log('start');

// // run for 1 time
// setTimeout(()=>{
//     console.log('middle run after 4sec ');
// },4000)

// setTimeout(()=>{
//     console.log('middle run after 2sec ');
// },2000)


// console.log('end');

// setInterval
// let timer = 0;
// let Id = setInterval(()=>{
//     timer++;
//     console.log(`timer: ${timer}`)
//     if(timer == 20){
//         clearInterval(Id)
//     }
// },1000)

// Promise

// let p1 = new Promise((resolve,reject)=>{
//     console.log("I am waiting for your promise");
//     setTimeout(()=>{
//         let data = "hii this is your data";
//         let err = "sorry i am not having your data";
//         resolve(data);
//         // reject(err);
//     },4000)
// })
// p1.then((data)=>{
//     console.log(data);
// // }).catch((err)=>{
//     // console.log(err)
// })

// asyns-await

async function movieData() {
    
    try{
        let responce = fetch("https://api.tvmaze.com/search/shows?q=girls")
        console.log(responce);
        let data = (await responce).json();
        console.log(data);
    }
    catch(error){
        console.log(error)
    }
}

movieData()