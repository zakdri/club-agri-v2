'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'cours-plannings.html');
const output = path.join(root, 'assets', 'docs', 'plannings-club-agri.pdf');
const candidates = [
  process.env.CLUB_CHROME,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium'
].filter(Boolean);
const browser = candidates.find(candidate => fs.existsSync(candidate));
if (!browser) throw new Error('Chrome or Edge is required to build the schedule PDF.');
if (!fs.existsSync(source)) throw new Error('Run npm run build before building the PDF.');
fs.mkdirSync(path.dirname(output), { recursive: true });
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'club-agri-pdf-'));
try {
  const result = spawnSync(browser, [
    '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
    `--user-data-dir=${profile}`, `--print-to-pdf=${output}`,
    `${pathToFileURL(source).href}?print=1`
  ], { encoding: 'utf8', timeout: 60000 });
  if (result.error || result.status !== 0 || !fs.existsSync(output)) {
    throw result.error || new Error(result.stderr || `PDF build failed (${result.status}).`);
  }
  console.log(`Built ${path.relative(root, output)} (${fs.statSync(output).size} bytes).`);
} finally {
  fs.rmSync(profile, { recursive: true, force: true });
}
