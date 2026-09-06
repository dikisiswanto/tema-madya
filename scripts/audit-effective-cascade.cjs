/**
 * Lightweight static audit for Madya's CSS ownership/effective-cascade debt.
 * It intentionally reports candidates rather than pretending to replace a browser cascade engine.
 */
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve('src/css/components');
const files = fs.readdirSync(root).filter(f => f.endsWith('.css'));
const occurrences = new Map();
for (const file of files) {
  const text = fs.readFileSync(path.join(root, file), 'utf8');
  const re = /([^{}@]+)\{([^{}]*)\}/g;
  let m;
  while ((m = re.exec(text))) {
    const selector = m[1].trim().replace(/\s+/g, ' ');
    if (!selector || selector.startsWith(':root')) continue;
    if (!occurrences.has(selector)) occurrences.set(selector, []);
    occurrences.get(selector).push(file);
  }
}
const multi = [...occurrences.entries()].filter(([, owners]) => new Set(owners).size > 1);
console.log(`Effective cascade candidate audit — ${files.length} CSS files`);
console.log(`Selectors spanning multiple files: ${multi.length}`);
for (const [selector, owners] of multi.sort((a,b) => new Set(b[1]).size - new Set(a[1]).size)) {
  console.log(`- ${selector} :: ${[...new Set(owners)].join(', ')}`);
}
