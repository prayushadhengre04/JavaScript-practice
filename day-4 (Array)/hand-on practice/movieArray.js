const movieArray = ["Set it up", "One Day", "How to lose a guy in 10 days", "10 things I hate about you", "Mumbai Pune Mumbai"];

console.log(movieArray);
console.log(movieArray[0]);
console.log(movieArray.at(-1));
console.log(movieArray.length);

movieArray.push("The girl next door");
movieArray.unshift("Old Boy")

console.log(movieArray);
movieArray.splice(1, 1);
console.log(movieArray);
