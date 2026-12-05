import { mkdir, copyFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';

const files = [
  'index.html',
  'styles.css',
  'sw.js',
  'manifest.webmanifest',
  'icon.svg',
  'src/app.js',
  'src/lighting.js',
  'src/questions.js',
  'src/storage.js',
  'src/scheduler.js',
  'math/index.html',
  'math/app.js',
  'math/visual.html',
  'math/questions.json'
];

for (const file of files) {
  const dest = join('dist', file);

  await mkdir(dirname(dest), { recursive: true });
  await copyFile(file, dest);
}

console.log('Built dist with Math Lab');
