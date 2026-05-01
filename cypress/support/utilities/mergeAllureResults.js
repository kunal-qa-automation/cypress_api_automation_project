const fs = require('fs');
const path = require('path');

function timestamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
}

const projectRoot = process.cwd();
const possibleResults = [
  path.join(projectRoot, 'cypress', 'reports', 'allureReports'),
  path.join(projectRoot, 'allure-results'),
  path.join(projectRoot, 'cypress', 'allure-results'),
];

let found = null;
for (const p of possibleResults) {
  if (fs.existsSync(p)) {
    const files = fs.readdirSync(p).filter(f => f.endsWith('.json') && f !== 'allureReport.json' && !f.startsWith('allureReport_'));
    if (files.length > 0) {
      found = { dir: p, files };
      break;
    }
  }
}

if (!found) {
  console.error('No Allure JSON result files found. Looked in:', possibleResults.join(', '));
  process.exit(1);
}

const { dir, files } = found;
console.log('Merging Allure JSON files from:', dir);

const combined = [];
for (const f of files) {
  const fp = path.join(dir, f);
  try {
    const raw = fs.readFileSync(fp, 'utf8');
    const parsed = JSON.parse(raw);
    combined.push(parsed);
  } catch (err) {
    console.warn('Skipping file (invalid JSON):', f, err && err.message ? err.message : err);
  }
}

if (combined.length === 0) {
  console.error('No valid JSON files found to merge. Aborting.');
  process.exit(1);
}

const outDir = path.join(projectRoot, 'cypress', 'reports', 'allureReports');
fs.mkdirSync(outDir, { recursive: true });

const outFile = path.join(outDir, 'allureReport.json');
fs.writeFileSync(outFile, JSON.stringify(combined, null, 2), 'utf8');

// Delete originals (user requested irreversible deletion)
for (const f of files) {
  const src = path.join(dir, f);
  try { fs.unlinkSync(src); } catch {}
}
console.log('Wrote combined Allure JSON (current):', outFile);
process.exit(0);
