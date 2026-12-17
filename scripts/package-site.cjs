'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
require(path.join(root, 'assets/club-data.js'));
const output = path.join(root, 'dist');
fs.mkdirSync(output, { recursive: true });
// Remove only obsolete generated assets when reusing a local package folder.
for (const retired of ['club-data.js', 'club-view.js', 'club-app.js']) {
  fs.rmSync(path.join(output, 'assets', retired), { force: true });
}
fs.rmSync(path.join(output, 'experiences.html'), { force: true });
// Refresh the generated document folder so removed source files cannot linger in a reused package.
fs.rmSync(path.join(output, 'assets', 'docs'), { recursive: true, force: true });
for (const page of globalThis.ClubData.navigation) {
  fs.copyFileSync(path.join(root, page.file), path.join(output, page.file));
}
// Allowlist deployment files: never publish source briefs, QA, or project notes.
for (const asset of ['club-react.js', 'club-react.js.LEGAL.txt', 'club-styles.css', 'homepage.css', 'fonts', 'icons', 'images', 'logo', 'docs']) {
  fs.cpSync(path.join(root, 'assets', asset), path.join(output, 'assets', asset), { recursive: true });
}
// Publish only the web-optimized hero; keep source videos in the project archive.
const deployedVideos = path.join(output, 'assets', 'videos');
fs.rmSync(deployedVideos, { recursive: true, force: true });
fs.mkdirSync(deployedVideos, { recursive: true });
fs.copyFileSync(path.join(root, 'assets', 'videos', 'club-agri-hero-v2.mp4'), path.join(deployedVideos, 'club-agri-hero-v2.mp4'));
fs.writeFileSync(path.join(output, '.nojekyll'), '');
console.log(`Packaged static client preview in dist/ (${globalThis.ClubData.navigation.length} HTML files and local assets).`);
