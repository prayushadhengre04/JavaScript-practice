function sumAll (...numbers) {
    // console.log(numbers.length);
    let sum = 0;
    for(let n of numbers)
        sum += n;
    return  sum;
}

console.log(sumAll(1, 2, 4));
