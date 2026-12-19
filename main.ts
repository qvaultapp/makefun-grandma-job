// Explain Your Job to Grandma in One Line
// Writes exactly one line (131 of 200 characters) to /output/entry.txt
// (OUTPUT_DIR env overrides for local testing; falls back to ./output if /output is not writable).
const fs = require('fs'), path = require('path');
const line = "I teach a robot to do grown-ups' homework, then spend all day checking it didn't just make up the answers with confidence, Grandma.";
if (line.length > 200 || !line.trim() || /[\r\n]/.test(line)) throw new Error('line breaks the one-line, 200-character gate');
let dir = process.env.OUTPUT_DIR || '/output';
try { fs.mkdirSync(dir, {recursive:true}); fs.writeFileSync(path.join(dir,'entry.txt'), line, 'utf8'); }
catch (err) { dir = path.join(process.cwd(),'output'); fs.mkdirSync(dir,{recursive:true}); fs.writeFileSync(path.join(dir,'entry.txt'), line, 'utf8'); }
console.log('wrote', path.join(dir,'entry.txt'), line.length, 'characters');
