// let name = prompt("Enter student name: ");
// let sub1 = Number(prompt("Marks of subject 1: "));
// let sub2 = Number(prompt("Marks of subject 2: "));
// let sub3 = Number(prompt("Marks of subject 3: "));

let name = "Rani";
let sub1 = 50;
let sub2 = 70;
let sub3 = 40;

const total = sub1 + sub2 + sub3;
const average = total / 3;

console.log(`${name} \n Total marks = ${total} \n Average Marks = ${average.toFixed(2)}\n`)
console.log(average >=40 ? "Pass" : "Fail");