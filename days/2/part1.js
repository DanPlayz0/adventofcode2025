import fs from 'fs';
const input = fs.readFileSync('input.txt', 'utf8').trim().split(',')
  .map((l)=>l.trim().match(/^(?<start>\d+)-(?<end>\d+)$/).groups);

function validNum(strNum) {
  // start 0
  if (strNum[0] === '0') return false;
  // duplicate
  if (strNum.length % 2 === 1) return true;
  if (strNum.slice(0,Math.floor(strNum.length/2)) === strNum.slice(Math.ceil(strNum.length/2))) return false;
  return true;
}

let invalidNums = [];
for (let {start, end} of input) {
  if (start)
  for (let i = (+start); i <= (+end); i++) {
    let strNum = i.toString();
    // console.log(strNum);
    if (!validNum(strNum)) invalidNums.push(strNum);
  }
}

// console.log(invalidNums);
console.log(invalidNums.reduce((a,c) => a+(+c), 0));