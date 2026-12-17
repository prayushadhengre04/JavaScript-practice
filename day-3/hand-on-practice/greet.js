function greet(name = "Guest") {
    console.log(`Hello ${name}!`);
}

greet();
greet("Aryaan");

function isEven (num) {
    if(num % 2 === 0) 
        return true;
    return false;
}

console.log(`is Even: ${isEven(9)}`);

function maxOfThree(n1, n2, n3) {
    if(n1 > n2 && n1 > n3)
        return n1;
    else if(n2 > n1 && n2 > n3)
        return n2;
    else if(n3 > n1 && n3 > n2)
        return n3;
    else
        return "All are equal";
}

console.log(`Max of three numbers: ${maxOfThree(1, -4, 2)}`);

function factorial(n) {
    let fact = 1;
    if(n <= 0)
        return 0;
    for(let i = 1; i <= n; i++) {
        fact *= i;
    }
    return fact;
}

console.log(`factorial: ${factorial(4)}`);

function isPrime(num) {
    // let prime = true;
    for(let i = 2; i <= num/2; i++) {
        if(num % i === 0)
            return false;
    }
    return true;
}

console.log(`Is prime: ${isPrime(49)}`);

function reverseString(str) {
    let revStr = "";
    for(let i = (str.length - 1); i >= 0; i--) {
        revStr += str[i]; 
    }
    return revStr;
}

console.log(`reverse string: ${reverseString("Hello")}`);

const celsiusToFahrenheit = (temp) => (temp * 1.8) + 32;

console.log(`temperature: ${celsiusToFahrenheit(100)}`)


