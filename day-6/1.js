const products = [
    {
        name: "Laptop",
        category: "Electronics",
        price: 55000,
        rating: 4.5,
        inStock: true
    },
    {
        name: "Wireless Mouse",
        category: "Electronics",
        price: 799,
        rating: 4.2,
        inStock: true
    },
    {
        name: "Keyboard",
        category: "Electronics",
        price: 1499,
        rating: 4.0,
        inStock: false
    },
    {
        name: "Running Shoes",
        category: "Fashion",
        price: 2499,
        rating: 4.3,
        inStock: true
    },
    {
        name: "T-Shirt",
        category: "Fashion",
        price: 599,
        rating: 3.9,
        inStock: true
    },
    {
        name: "Wrist Watch",
        category: "Accessories",
        price: 3499,
        rating: 4.6,
        inStock: false
    },
    {
        name: "Backpack",
        category: "Accessories",
        price: 1299,
        rating: 4.1,
        inStock: true
    },
    {
        name: "Coffee Maker",
        category: "Home Appliances",
        price: 3999,
        rating: 4.4,
        inStock: true
    },
    {
        name: "Water Bottle",
        category: "Home & Kitchen",
        price: 499,
        rating: 3.8,
        inStock: false
    },
    {
        name: "Headphones",
        category: "Electronics",
        price: 1999,
        rating: 4.7,
        inStock: true
    }
];

// 1. Retrun name of all products
console.log("Name of all products:");
console.log(products.map(p => p.name));

// 2. filter and sort
console.log("Filter according to rating and sort:");
console.log(products.filter(p => p.rating >= 4 && p.inStock === true).sort((a, b) => a.price - b.price));

// 3. 10% discount and return a new array
console.log("New array with discounted price:")
console.log(products.map(p => ({...p, discountPrice: p.price - (p.price * 10/100)})));

// 4. sum of instock products
console.log("Total price of in-stock products: ");
console.log(products.reduce((acc, p) => {
    if(p.inStock === true)
        acc += p.price;
    return acc;
}, 0))

// 5. expensice product 
console.log("Expensive Product: ");
console.log(products.reduce((acc, p) => {
    if(p.price > acc.price){ 
        acc = p;
    }
    return acc;
}, products[0]))

// 6. products in each category
console.log("Product in each category: ");
console.log(products.reduce((acc, p) => {
    (acc[p.category] ??= []).push(p.name);
    return acc;
}, {}));

console.log(products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] ?? 0) + 1;
    return acc;
}, {}));


