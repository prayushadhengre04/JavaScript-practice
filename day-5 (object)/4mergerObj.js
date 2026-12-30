const a = {x: 1, y: 2};
const b = {x: 11, y: 22};

function mergeObject(a, b) {
    return {...a, ...b};
}

console.log(mergeObject(a, b));

