const arr = [3, 2, 1, 5, 6, 2];

function minimum(arr) {
    let min = Infinity;
    for(let a of arr)
        if(a < min) min = a;
    return min;
}

function maximum(arr) {
    let max = arr[0];
    for(let a of arr)
        if(a > max) max = a;
    return max;
}

console.log(minimum(arr));
console.log(maximum(arr));
