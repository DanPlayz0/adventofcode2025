import fs from 'fs';
const input = fs.readFileSync('input.txt', 'utf8').trim().split('\n');

let dialNum = 50;
let dialZeroInt = 0;

const properMod = (a, n) => ((a % n) + n) % n;

function dialMove(direction, steps) {
  if (direction === 'L') dialNum -= steps;
  if (direction === 'R') dialNum += steps;
  dialNum = properMod(dialNum, 100);
  if (dialNum === 0) dialZeroInt += 1;
}

for (const line of input) {
  const match = line.trim().match(/^(?<direction>[LR])(?<steps>\d+)$/);
  const { direction, steps } = match.groups;
  dialMove(direction, parseInt(steps, 10));
}

console.log(dialZeroInt, dialNum);

