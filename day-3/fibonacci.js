function fibonacci(n) {
    let a = 0;
    let b = 1;
    let series = [];
   for(let i = 1; i <= n; i++ ) { 
        let next = a + b;
        series.push(a);
        a = b;
        b  = next;
    }
    return series;
}

console.log(fibonacci(8));
