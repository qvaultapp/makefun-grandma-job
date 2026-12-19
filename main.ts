// Grandma one-liner: emit a single sentence, nothing else.
// The sentence must stay within the 200-character cap and contain no line break.
const fs = require('fs');
const path = require('path');

const sentence = "I teach a robot to do grown-ups' homework, then spend all day checking it didn't just make up the answers with confidence, Grandma.";

function checkSentence(text) {
  if (text !== text.trim() || !text) throw new Error('sentence must be non-empty with no stray padding');
  if (text.length > 200) throw new Error('sentence over the 200-character cap');
  if (text.includes('\n') || text.includes('\r')) throw new Error('sentence must be one line');
  return text;
}

function writeSentence(text) {
  const targetDir = process.env.OUTPUT_DIR || '/output';
  try {
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'entry.txt'), text, 'utf8');
    return targetDir;
  } catch (err) {
    const fallbackDir = path.join(process.cwd(), 'output');
    fs.mkdirSync(fallbackDir, { recursive: true });
    fs.writeFileSync(path.join(fallbackDir, 'entry.txt'), text, 'utf8');
    return fallbackDir;
  }
}

const checked = checkSentence(sentence);
const writtenTo = writeSentence(checked);
console.log(`entry.txt written to ${writtenTo} (${checked.length} characters)`);
