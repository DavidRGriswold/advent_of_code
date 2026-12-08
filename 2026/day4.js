var fname = process.argv[2];
console.log(fname);
var fs = require("fs"),
    path = require("path"),
    filePath = path.join(__dirname, fname);

let input = fs.readFileSync(filePath).toString();
let total = 0;
for (let barcode of input.split("\n")) {
    for (let l = 1; l <= barcode.length; l++) {
        if (allSame(barcode, l)) {
            total += l;
            break;
        }
    }
}
console.log("Total: " + total)

barcode = input.split("\n").join("")
for (let l = 1; l <= barcode.length; l++) {
    if (allSame(barcode, l)) {
        console.log("Total part 2: " + l)
        break
    }
}


// returns true if every nth letter of barcode is the same
function allSame(barcode, n) {
    for (let start = 0; start < n; start++) {
        let current = barcode.charAt(start)
        for (let next = start + n; next < barcode.length; next += n) {
            if (barcode.charAt(next) == current || barcode.charAt(next) == "?") {
                continue
            } else if (current == "?") {
                current = barcode.charAt(next)
            } else {
                return false;
            }
        }
    }
    return true;
}


