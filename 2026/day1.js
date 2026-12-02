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


let map = {}
input.split("\n").map(Number).forEach((id) => {
  if (map[id]) {
    map[id].count++;
  } else {
    map[id] = { id: id, count: 1 }
  }
});


let mapArr = Object.values(map);
mapArr.sort((a, b) => b.count - a.count)

let l = mapArr.length;
console.log("Part 1: " + (mapArr[0].id * mapArr[1].id * mapArr[2].id));
console.log("Part 2: " + (mapArr[l - 1].id * mapArr[l - 2].id * mapArr[l - 3].id));
