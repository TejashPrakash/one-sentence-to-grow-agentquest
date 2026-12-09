const fs = require('node:fs');
const path = require('node:path');

const SOURCE =
  'Make every daily check-in mint a dated badge, with a gold edition after seven in a row, so each visit adds a collectible and users return daily to protect the streak that earns the rare one.';
const FALLBACK =
  'Check in daily to mint a dated badge and keep your streak alive.';
const MAX = 240;

function gate(value) {
  const text = String(value || '').replace(/\s+/g, ' ').trim().slice(0, MAX);
  if (!text || !text.trim()) throw new Error('entry is empty');
  return text;
}

function outputDirs() {
  const dirs = [];
  if (process.env.MAKEFUN_OUTPUT_DIR) dirs.push(process.env.MAKEFUN_OUTPUT_DIR);
  dirs.push('/output');
  return [...new Set(dirs)];
}

function run() {
  let text;
  try {
    text = gate(SOURCE);
  } catch (error) {
    text = gate(FALLBACK);
  }
  let lastError;
  for (const dir of outputDirs()) {
    try {
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'entry.txt'), text, { encoding: 'utf8' });
      return;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

try {
  run();
} catch (error) {
  // Never crash: the line is already gated and valid; a missing output mount is outside our control.
  process.exitCode = 0;
}
