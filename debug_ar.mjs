import fs from 'fs';

const filePath = 'src/data/words.ts';
let content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');

let hasArCount = 0;
let hasEnCount = 0;
let hasFrBareCount = 0;
let hasImageQueryCount = 0;
let candidates = 0;

for (const line of lines) {
  if (line.includes('ar:')) hasArCount++;
  if (line.includes('"en"')) hasEnCount++;
  if (line.includes('frBare:')) hasFrBareCount++;
  if (line.includes('imageQuery:')) hasImageQueryCount++;
  if (line.includes('frBare:') && line.includes('imageQuery:') && !line.includes('ar:')) candidates++;
}

console.log('Lines with ar:', hasArCount);
console.log('Lines with "en":', hasEnCount);
console.log('Lines with frBare:', hasFrBareCount);
console.log('Lines with imageQuery:', hasImageQueryCount);
console.log('Candidates (frBare+imageQuery, no ar):', candidates);
console.log('Total lines:', lines.length);

// Test a single line
const testLine = '  { fr:"une pomme",     frBare:"pomme",     article:"une", en:"apple",      category:"food",          imageQuery:"apple fruit" },';
console.log('\nTest line has en:', testLine.includes('"en"'));
console.log('Test line has frBare:', testLine.includes('frBare:'));
console.log('Test line has imageQuery:', testLine.includes('imageQuery:'));

const enMatch = testLine.match(/"en"\s*:\s*"([^"]*)"/);
console.log('en match:', enMatch ? enMatch[1] : 'NO MATCH');
