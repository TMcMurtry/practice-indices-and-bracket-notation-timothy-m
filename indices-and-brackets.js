let books = [["Harry Potter", "Lord of the Rings", "Redwall"], 
["Sapiens", "1491", "The Rational Optimist"], 
["The gates of fire", "The virtues of war", "The last of the amazons"]];

console.log(books[0][0]);
console.log(books[0][1]);
console.log(books[0][2]);
console.log(books[1][0]);
console.log(books[1][1]);
console.log(books[1][2]);
console.log(books[2][0]);
console.log(books[2][1]);
console.log(books[2][2]);

let row = 1
let item = 0

console.log(books[row][item]);

for (let i = 1; i < (books.length - 1); i++) {
    for (let j = 0; j < books[i].length; j++) {
        console.log(books[i][j]);
    }
}
