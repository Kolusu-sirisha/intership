let d= 54;
let hight = d%10;
console.log(hight)
//extracting using the /
let marks=54
let totalmarks=marks/10
console.log(totalmarks)
//nested loop 
let student=10;
for(i=1;i>=5;i++);
{
    for(c=10;c>=8;c--);
    console.log(student);
}
//nested condition
let age = 20;
let hasStudentId = true;

if (age >= 18) {
  if (hasStudentId) {
    console.log("Adult student discount applied");
  } else {
    console.log("Regular adult ticket");
  }
} else {
  console.log("Child/teen ticket applied");
}


for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    break; // Stops the loop completely!
  }
  console.log(i);
}
for (let k = 1; k <= 10; k++) {
  if (k === 5) {
    continue; // Stops the loop completely!
  }
  console.log(k)
}

for(let row=1; row<=3; row++ ){
    let line =""
    for(let col=1; col<=3; col++)
        line+="*"
    console.log(line)
}
let totalRows = 4;

for (let row = 1; row <= totalRows; row++) {
let line = "";
for(let spac = 1; spac <= totalRows - row; spac++) {
    line += " ";
  }

  for (let star = 1; star <= row; star++) {
    line += "*";
  }

  console.log(line);
}  
