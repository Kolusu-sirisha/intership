//syntax erroe and run time error
console.log("hello world");
let score = 32;
let marks = 23;
console.log(score);
//javascript data types
let a = 50;
console.log(a,typeof a);
let b = "chipps";
console.log(b,typeof b);
let annavaram;
console.log(annavaram, typeof annvaram);
let markes = 35;
let scores = markes ==35;
console.log(scores, typeof scores);
if(scores){
    console.log("elegible for pass")
}
else{
    console.log("fail")
}
let apple;
console.log(apple, typeof apple);
let f=4;
g=5
console.log(f+g)
console.log(f*g)
let scoress = 5;
scoress+=5;
console.log(scoress)
let age = 20;
let hasTicket = true;
let isBanned = false;
console.log(age >= 18 && hasTicket); 
console.log(age < 18 || hasTicket);  
console.log(!isBanned); 

const appName = "My App"; // Global variable
function greet() {
  console.log("Welcome to " + appName); 
}
greet(); 
console.log(appName);             

function calculateBonus() {
  const bonus = 500; // Function scope is decleared the value in side the box
  console.log(bonus); // Output: 500
}

let isOnline = false;
if (isOnline) {
  console.log("Connected");
} else {
  console.log("Offline");
}


let sisOnline = false;
if (isOnline) {
  console.log("Connected");
} else {
  console.log("Offline");
}