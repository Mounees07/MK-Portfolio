// Regenerates public/Mounesh_Kumar_Resume.pdf from scripts/resume.html.
// Usage: npm run resume   (uses a local Chrome or Edge; override with CHROME_BIN)
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public', 'Mounesh_Kumar_Resume.pdf');
const src = pathToFileURL(join(root, 'scripts', 'resume.html')).href;

const candidates = [
  process.env.CHROME_BIN,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/microsoft-edge',
].filter(Boolean);

const bin = candidates.find((p) => existsSync(p));
if (!bin) {
  console.error('No Chrome or Edge found. Set CHROME_BIN to your browser path and retry.');
  process.exit(1);
}

mkdirSync(dirname(out), { recursive: true });
const profile = mkdtempSync(join(tmpdir(), 'mk-resume-'));
const result = spawnSync(
  bin,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    '--virtual-time-budget=6000',
    `--user-data-dir=${profile}`,
    `--print-to-pdf=${out}`,
    src,
  ],
  { stdio: 'ignore' }
);
rmSync(profile, { recursive: true, force: true });

if (result.status !== 0 || !existsSync(out)) {
  console.error('Could not generate the PDF. Exit code:', result.status);
  process.exit(1);
}
console.log('Resume written to', out);
