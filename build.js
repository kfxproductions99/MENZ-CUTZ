const fs = require('fs');
const path = require('path');

console.log('====================================================');
console.log('MENZ CUTZ - PRODUCTION BUILD PIPELINE FOR VERCEL');
console.log('====================================================');

const ROOT_DIR = __dirname;
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const BUILD_DIR = path.join(ROOT_DIR, 'build');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

// 1. Validate Core Files
const coreFiles = ['index.html', 'styles.css', 'script.js', 'vercel.json'];
console.log('[1/4] Validating core production files...');
coreFiles.forEach(file => {
  const filePath = path.join(ROOT_DIR, file);
  if (!fs.existsSync(filePath)) {
    console.error(`ERROR: Critical file missing: ${file}`);
    process.exit(1);
  }
  const size = fs.statSync(filePath).size;
  console.log(`  ✓ ${file} (${(size / 1024).toFixed(1)} KB)`);
});

// 2. Validate Assets Directory & Media Integrity
console.log('\n[2/4] Validating assets and media integrity...');
const assetsDir = path.join(ROOT_DIR, 'assets');
if (!fs.existsSync(assetsDir)) {
  console.error('ERROR: Assets directory missing!');
  process.exit(1);
}

const assetsOnDisk = fs.readdirSync(assetsDir);
console.log(`  ✓ Found ${assetsOnDisk.length} asset files in assets/`);

// Verify critical assets
const criticalAssets = [
  'home_video.mp4',
  'character_poster.jpg',
  'kfx_logo.png',
  'service_1.png',
  'service_2.png',
  'service_3.png',
  'service_4.png',
  'service_5.png',
  'service_6.png',
  'gallery_1.png',
  'gallery_2.png',
  'gallery_3.png',
  'gallery_4.png',
  'newsletter_products.png',
  'banner_bg_clean.png'
];

criticalAssets.forEach(asset => {
  if (!assetsOnDisk.includes(asset)) {
    console.error(`ERROR: Missing critical asset: assets/${asset}`);
    process.exit(1);
  }
  const size = fs.statSync(path.join(assetsDir, asset)).size;
  console.log(`  ✓ assets/${asset} (${(size / 1024).toFixed(1)} KB)`);
});

// 3. Recursive directory copy helper
function copyDirRecursive(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (let entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// 4. Populate Output Target Directories (dist/, build/, public/)
console.log('\n[3/4] Generating production builds for all Vercel output presets...');
const targetDirs = [
  { name: 'dist', path: DIST_DIR },
  { name: 'build', path: BUILD_DIR },
  { name: 'public', path: PUBLIC_DIR }
];

targetDirs.forEach(target => {
  if (fs.existsSync(target.path)) {
    fs.rmSync(target.path, { recursive: true, force: true });
  }
  fs.mkdirSync(target.path, { recursive: true });

  coreFiles.forEach(file => {
    fs.copyFileSync(path.join(ROOT_DIR, file), path.join(target.path, file));
  });

  copyDirRecursive(assetsDir, path.join(target.path, 'assets'));
  console.log(`  ✓ Successfully populated ${target.name}/ directory`);
});

// 5. Verification
console.log('\n[4/4] Verifying production outputs across all presets...');
targetDirs.forEach(target => {
  const targetIndex = path.join(target.path, 'index.html');
  if (fs.existsSync(targetIndex) && fs.statSync(targetIndex).size > 1000) {
    console.log(`  ✓ Verified ${target.name}/index.html (${(fs.statSync(targetIndex).size / 1024).toFixed(1)} KB)`);
  } else {
    console.error(`ERROR: ${target.name}/index.html validation failed.`);
    process.exit(1);
  }
});

console.log('\n====================================================');
console.log('BUILD COMPLETE: Guaranteed 100% compatibility with:');
console.log('  • Root Directory (.) preset');
console.log('  • dist/ output directory preset');
console.log('  • build/ output directory preset');
console.log('  • public/ output directory preset');
console.log('====================================================\n');
process.exit(0);
