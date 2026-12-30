const products = [
    {name: "Pens", price: 10, inStock: true},
    {name: "Soft toys", price: 250, inStock: true},
    {name: "Notebooks", price: 200, inStock: false},
    {name: "Mugs", price: 300, inStock: true},
    {name: "Drawing Book", price: 70, inStock: false},
]

function expensiveProduct(products) {
    max = products[0]
    for(let e of products) {
        if(e.price > max.price) {
            max = e
        }      
    }
    return max;
}

console.log(expensiveProduct(products));
console.log("Products in stock");
for(let p of products) {
    if(p.inStock === true)
        console.log(p);
}