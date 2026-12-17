let primeNo = [];


for (let i = 1; i <= 50 ; i++) {
    let isPrime = true;
    for(let j = 2; j < i/2 ; j++) {
        if(i % j === 0)
            isPrime = false;
    }
    if(isPrime)
        primeNo.push(i);
    // console.log(i);
}

console.log(primeNo);
