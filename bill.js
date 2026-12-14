// მეგობრები რესტორნის ანგარიშს ინაწილებენ
const billText = "87";
const friends = 4;
const wallet = 25;
const bill = Number(billText);
const leftover = bill % friends;
const isEven = friends % 2 === 0;
const isOdd = friends % 2 !== 0;
const sharePerFriend = Math.floor(bill / friends);
console.log("ლუწია:", isEven);
console.log("კენტი:", isOdd);
console.log("დარჩენილია:", leftover === 0);
console.log("თითო მეგობარს უნდა რომ თავისი წილი დადოს:", sharePerFriend);
wallet > 0 && bill > 0  ? console.log("გადახდა შესაძლებელია")
: console.log("გადახდა შეუძლებელია");
console.log(Number("ten")) // nan. ვინაიდან ტექსტურია ბრჭყალების გამო, რიცხვად ვერ აღიქვამს...
// პ.ს. ძალიან ვიწვალე -_- ხო კიდევ, ჯს თავად მეხმარებოდა რაღაცეების დაწერაში და უფრო გამიმარტივა პროცესი 