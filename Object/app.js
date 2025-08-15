// object

// let person = {
//     name: "Basavaraj",
//     age: 19,
//     favcolor: "Red",
//     isStudent: true,
// }
// console.log(person);
// console.log(person.age);
// console.log(person["favcolor"]);

// // update in object
// person.name = "Basavaraj Kamadolli";
// console.log(person);

// // add property
// person.address = "Haveri";
// console.log(person);

// // delete
// delete person.age;
// console.log(person);

// advance topic -> method

let marks ={
    dbms: 70,
    web: 80,
    Python: 50,
    details: function info(){
        let total = `${this.dbms}`+`${this.web}`+`${this.Python}`;
        return(`my total marks is ${total}`);
        
    }
}
console.log(marks.details());