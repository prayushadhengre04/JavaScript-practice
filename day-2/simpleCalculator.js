let a = 3; 
let b = 5;

// (+, - , *, /)
ch = '-';

switch (ch) {
    case '+': 
        console.log(`${a} + ${b} = ${a + b}`);
        break;
    case '-':
        console.log(`${a} - ${b} = ${a - b}`);
        break;
    case '*':
        console.log(`${a} * ${b} = ${a * b}`);
        break;
    case '/':
        console.log(`${a} / ${b} = ${a / b}`);
        break;
    default:
        console.log("Incorrect choice!!")
        break;
}