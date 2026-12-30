const people = [
    {name: "Asha", city: "Nagpur"},
    {name: "Rohit", city: "Pune"},
    {name: "Rohan", city: "Nagpur"},
]

function groupByCity(people) {
    const obj = {};
    for (let p of people) {
        (obj[p.city] ??= []).push(p.name);
    }
    return obj;
}

console.log(groupByCity(people));
