const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const WWW = path.join(ROOT, 'www');

fs.rmSync(WWW, { recursive: true, force: true });
fs.mkdirSync(WWW, { recursive: true });

for (const file of fs.readdirSync(ROOT)) {
  if (file.endsWith('.html')) {
    fs.copyFileSync(path.join(ROOT, file), path.join(WWW, file));
  }
}

for (const dir of ['styles', 'scripts']) {
  fs.cpSync(path.join(ROOT, dir), path.join(WWW, dir), { recursive: true });
}

console.log('Built www/ for Capacitor Android');
