const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');

const exts = ['.png', '.jpg', '.jpeg', '.webp', '.svg', '.gif', '.PNG'];

function isAsset(file) {
  return exts.includes(path.extname(file));
}

function moveFile(src, destDir) {
  const fileName = path.basename(src);
  const dest = path.join(destDir, fileName);
  try {
    fs.renameSync(src, dest);
    console.log(`Moved: ${src} -> ${dest}`);
  } catch (err) {
    console.error(`Failed to move ${src}:`, err.message);
  }
}

function scanAndMove(dir) {
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const full = path.join(dir, item);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      // skip node_modules and public and .git
      if (['node_modules', 'public', '.git'].includes(item)) continue;
      scanAndMove(full);
    } else if (stat.isFile()) {
      if (isAsset(full)) {
        moveFile(full, PUBLIC_DIR);
      }
    }
  }
}

if (!fs.existsSync(PUBLIC_DIR)) {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
}

console.log('Scanning repository for image assets to move into public/ ...');
scanAndMove(ROOT);
console.log('Done. Review public/ to confirm images moved.');
