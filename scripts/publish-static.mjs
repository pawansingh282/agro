import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';

const page = await readFile('dist/app.html', 'utf8');
await writeFile('dist/index.html', page);
await writeFile('index.html', page.replaceAll('./assets/', './dist/assets/'));
const routes = ['about','product','organic','mission','campaigns','contact','blog-1','blog-2','blog-3','blog-4','blog-5'];
for (const route of routes) {
  await mkdir(`dist/${route}`, { recursive: true });
  await writeFile(`dist/${route}/index.html`, page.replaceAll('./assets/', '../assets/'));
  await mkdir(route, { recursive: true });
  await writeFile(`${route}/index.html`, page.replaceAll('./assets/', '../dist/assets/'));
}
await rm('dist/app.html');
