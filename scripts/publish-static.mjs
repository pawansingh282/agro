import { readFile, rm, writeFile } from 'node:fs/promises';

const page = await readFile('dist/app.html', 'utf8');
await writeFile('dist/index.html', page);
await writeFile('index.html', page.replaceAll('./assets/', './dist/assets/'));
await rm('dist/app.html');
