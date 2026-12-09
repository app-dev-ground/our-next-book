// Rebuilds worker.js after you edit page.html: node build.mjs
import fs from 'node:fs'; import crypto from 'node:crypto';
const html = fs.readFileSync('page.html', 'utf8').replace('  api: "",', '  api: location.origin,');
const w = fs.readFileSync('worker.js', 'utf8');
const i = w.indexOf('const PAGE = '), j = w.indexOf('const MAX_BYTES');
const tag = crypto.createHash('sha256').update(html).digest('hex').slice(0, 16);
fs.writeFileSync('worker.js', w.slice(0, i) + 'const PAGE = ' + JSON.stringify(html) + ';\nconst PAGE_TAG = "' + tag + '";\n\n' + w.slice(j));
console.log('worker.js updated');
