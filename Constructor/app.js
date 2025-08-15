
// constructor function

// function person(){
//     this.name = "Sachin";
//     this.favColor = "White";
//     this.age = 19;
// }

// let user = new person();
// console.log(user);

// custom constructor function
function person(naam,Color,umar){
    this.name = naam;
    this.favColor = Color;
    this.age = umar;
}

let user = new person("Sachin","Red",19);
console.log(user);