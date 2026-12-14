// მეგობრები რესტორნის ანგარიშს ინაწილებენ
const billText = "87";
const friends = 4;
const wallet = 25;
const bill = Number(billText);
const leftover = bill % friends;
const isEven = friends % 2 === 0;
const isOdd = friends % 2 !== 0;
console.log("ლუწია:", isEven);
console.log("კენტი:", isOdd);
console.log("დარჩენილია:", leftover === 0);
wallet > 0 && bill > 0  ? console.log("გადახდა შესაძლებელია")
: console.log("გადახდა შეუძლებელია");
console.log(Number("ten")) // nan
