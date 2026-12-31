import { readFileSync, writeFileSync } from 'node:fs';

const builtHtml = new URL('../web-next/dist/index.html', import.meta.url);
const releaseHtml = new URL('../static/management.html', import.meta.url);
const licenses = [
  new URL('../LICENSE', import.meta.url),
  new URL('../web-next/LICENSE', import.meta.url),
];

const html = readFileSync(builtHtml, 'utf8').replace(/\r\n?/g, '\n');
const notice = licenses.map((file) => readFileSync(file, 'utf8').replace(/\r\n?/g, '\n').trim()).join('\n\n');
writeFileSync(releaseHtml, `${html.trimEnd()}\n<!--\n${notice}\n-->\n`, 'utf8');
console.log('Wrote static/management.html from web-next/dist/index.html');
