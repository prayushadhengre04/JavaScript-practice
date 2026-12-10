let num = 456;
let sum = 0;

let dig = num % 10;
sum += dig;
num /= 10;
dig = num % 10;
sum += dig;
num /=10;
sum += num;

console.log(Math.floor(sum));
