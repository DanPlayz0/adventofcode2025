import fs from 'fs';
const input = fs.readFileSync('input.txt', 'utf8').trim().split(',')
  .map((l)=>l.trim().match(/^(?<start>\d+)-(?<end>\d+)$/).groups);

function validNum(strNum) {
  // start 0
  if (strNum[0] === '0') return false;
  // duplicate
  // if (strNum.length % 2 === 0) {
  //   if (strNum.slice(0,Math.floor(strNum.length/2)) === strNum.slice(Math.ceil(strNum.length/2))) return false;
  // }
  // for (let i = 2; i < strNum.length; i++) {
  //   const part = strNum.slice(0,i);
  //   const nextPart = strNum.slice(i);
  //   if (nextPart.startsWith(part)) return false;
  // }

  for (let i = 1; i < strNum.length; i++) {
    const part = strNum.slice(0,i);
    const repeated = part.repeat(Math.ceil(strNum.length / part.length));
    if (repeated == strNum) return false;
  }

  // let works = false;
  // for (let i = 1; i < strNum.length; i++) {
  //   if (strNum.slice(0,i).includes(strNum.slice(i, i+i))) works = true;
  //   else works = false;
  // }
  // return works;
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

console.log(invalidNums);
console.log(invalidNums.reduce((a,c) => a+(+c), 0));