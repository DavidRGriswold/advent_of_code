var fname = process.argv[2];
console.log(fname);
var fs = require("fs"),
    path = require("path"),
    filePath = path.join(__dirname, fname);

let input = fs.readFileSync(filePath).toString();

// PART 1
let buttons = input.split(" ");
buttons.push("")
let total = 0
let possibleValues = new Set()
for (let b1 of buttons) {
    for (let b2 of buttons) {
        for (let b3 of buttons) {
            let v = 0
            v = applyButton(v, b1)
            v = applyButton(v, b2)
            v = applyButton(v, b3)
            if (v == 91) {
                console.log(b1, b2, b3)
            }
            if (!possibleValues.has(v)) {
                total += v
                possibleValues.add(v)
            }
        }
    }
}

// PART 2 

possibleValues = new Set([0])

let keepGoing = true
while (keepGoing) {
    keepGoing = false
    for (let val of [...possibleValues]) {
        for (let b of buttons) {
            let newVal = applyButton(val, b)
            if (newVal >= 10000) continue
            if (!possibleValues.has(newVal)) {
                possibleValues.add(newVal)
                keepGoing = true
            }
        }
    }
}

// PART 2
console.log([...possibleValues].reduce((a, b) => a + b))

function applyButton(val, button) {
    let oldVal = val
    if (button == "") return val// to handle less than three presses
    if (button == "[oct]") {
        val = Number(val.toString(8))
    } else if (button == "[bksp]") {
        val = Math.floor(val / 10)
    } else if (button.charAt(1) == "*") {
        let mult = Number(button.substring(2, button.length - 1))
        val *= mult
    } else if (button.charAt(1) == "/") {
        let div = Number(button.substring(2, button.length - 1))
        val = Math.floor(val / div)
    } else if (button.indexOf("->") < 0) {
        let digit = button.substring(1, button.length - 1)
        val = Number(val.toString() + digit)
    } else {
        // must be the arrow
        let aStart = button.indexOf("->")
        let leftNum = button.substring(1, aStart)
        let rightNum = button.substring(aStart + 2, button.length - 1)
        val = Number(val.toString().replaceAll(leftNum, rightNum))
    }
    return val
}