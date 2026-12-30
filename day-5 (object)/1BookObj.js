const book = {
    title: "JavaScript for Beginners",
    author: "John Smith",
    price: 499,
    tags: ["JavaScript", "Programming", "Web Development", "Beginner"]
};

function getSummary(book) {
    return `Title of the book is ${book.title} written by ${book.author} which has all the requireds tags like ${book.tags} with price if Rs. ${book.price}.`
}

console.log(getSummary(book));
