const arr = [1, 2, 3, 4, 5];

function sum(arr) {
    let s = 0;
    for (let n of arr) 
        s += n;
    return s;
}

function avg(arr){
    return a = sum(arr) / arr.length;
}
console.log(sum(arr));
console.log(avg(arr));


