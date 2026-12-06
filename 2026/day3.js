var fname = process.argv[2];
console.log(fname);
var fs = require("fs"),
    path = require("path"),
    filePath = path.join(__dirname, fname);

let input = fs.readFileSync(filePath).toString();

let arr = input.split("\n").map(e => e.split(""))
let coordinates = [];
let sqcount = 0;
for (let r = 0; r < arr.length; r++) {
    for (let c = 0; c < arr.length; c++) {
        if (arr[r][c] != '#') continue;
        coordinates.push({ r: r, c: c });
        for (let w = 1; c + w < arr.length && r + w < arr.length; w++) {
            if (arr[r + w][c] == '#' && arr[r][c + w] == '#' && arr[r + w][c + w] == '#') {
                sqcount++;
            }
        }
    }
}

console.log(sqcount)

// iterate through the coordinates
console.log(coordinates)
let c = 0;
for (let i = 0; i < coordinates.length; i++) {
    let p1 = coordinates[i]
    for (let j = i + 1; j < coordinates.length; j++) {
        let p2 = coordinates[j]
        let w = p2.c - p1.c // this could be negative
        let h = p2.r - p1.r // can be sure this is >= 0
        if ((p1.c + h < arr.length && p1.r - w < arr.length && p1.c + h >= 0 && p1.r - w >= 0 && arr[p1.r - w][p1.c + h] == '#') &&
            (p2.c + h < arr.length && p2.r - w < arr.length && p2.c + h >= 0 && p2.r - w >= 0 && arr[p2.r - w][p2.c + h] == '#')) {
            c++
        }
    }
}
// ended up double-counting, which makes sense and i'm sure i could improve it
// but i don't really wanna fix it so I'm leaving it.
console.log(c / 2);

