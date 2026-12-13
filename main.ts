import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const file = readdirSync('/input')[0];
writeFileSync('/output/' + file.slice(0, -2) + 'out', readFileSync('/input/' + file, 'utf8').replace(/.*\n/, '').replace(/(.)\1*/g, b => b.length + b[0]));
