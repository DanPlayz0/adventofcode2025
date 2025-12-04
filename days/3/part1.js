import fs from 'fs';
const input = fs.readFileSync('input.txt', 'utf8').trim().split('\n');

let bestLineBatteries = [];
for (let line of input) {
  let bestBattery = 0;
  let battery = 0;
  for (let i = 0; i < line.length; i++) {
    for (let j = i; j < line.length; j++) {
      if (i === j) continue;
      const pb1 = line[i];
      const pb2 = line[j];
      battery = parseInt(pb1+pb2);
      if (battery > bestBattery) {
        bestBattery = battery;
      }
    }
  }
  bestLineBatteries.push(bestBattery);
}
console.log(bestLineBatteries);
console.log(bestLineBatteries.reduce((a, b) => a + b, 0));