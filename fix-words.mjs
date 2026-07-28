import fs from 'fs';

const raw = fs.readFileSync('src/data/words.ts', 'utf-8');

// The file has entries that look like:
// { fr:"...", frBare:"...", ..., imageQuery:"..." , translations:{ en:"...", ..., de:"..." } },
// But some are missing the closing } for the VocabWord because the regex ate it.
// We need to fix lines where depth doesn't end at 0.

const lines = raw.split('\n');
const fixed = [];
let pendingClose = false;

for (let i = 0; i < lines.length; i++) {
  let line = lines[i];
  
  // If previous line had unbalanced braces, add the missing closing
  if (pendingClose) {
    // Insert },  at the start of this line's indentation
    const indent = line.match(/^(\s*)/)[1];
    line = indent.slice(2) + '}, ' + line.trimStart();
    pendingClose = false;
  }
  
  // Check brace depth
  let depth = 0;
  for (const ch of line) {
    if (ch === '{') depth++;
    if (ch === '}') depth--;
  }
  
  if (depth === 1) {
    // Line opens a brace but doesn't close it - add closing
    pendingClose = true;
  }
  
  fixed.push(line);
}

fs.writeFileSync('src/data/words.ts', fixed.join('\n'), 'utf-8');

// Verify brace balance in the array sections
const content = fixed.join('\n');
let depth = 0;
let inArray = false;
for (let i = 0; i < content.length; i++) {
  const ch = content[i];
  if (ch === '{') depth++;
  if (ch === '}') depth--;
  if (depth < 0) {
    console.log('Negative depth at position ' + i);
    break;
  }
}
console.log('Final depth: ' + depth);
console.log('Fixed ' + fixed.length + ' lines');
