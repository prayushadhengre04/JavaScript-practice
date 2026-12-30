const str = ["Java", "JavaScript", "Typescript"];

countCharacter = (str) => str.map(s => ({s: s.length}));

console.log(countCharacter(str))