/* To run this code, you need to have node.js installed on your computer.
 * You can then run the command `node day1.js data1.txt` to run your code on
 * input stored inside a file called data1.txt
 */

/* These first 7 lines simply read the input into a single string called input */
var fname = process.argv[2];
console.log(fname);
var fs = require("fs"),
    path = require("path"),
    filePath = path.join(__dirname, fname);

let input = fs.readFileSync(filePath).toString();

let rainbow = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 }

let pos = 0;
let dist = 0;
let inArr = []
for (let l of input) {
    let c = rainbow[l] - pos
    dist += (c > 0) ? c : 6 + c
    pos = dist % 6
    console.log(dist)
    inArr.push(l)
}
console.log("Part 1: " + dist)

rainbow["r"] = 6
inArr = inArr.sort((a, b) => rainbow[b] - rainbow[a])

pos = 0;
dist = 0;

for (let l of inArr) {
    let c = rainbow[l] - pos
    dist += (c > 0) ? c : 6 + c
    pos = dist % 6
    console.log(dist)
}

console.log("Part 2: " + dist)

