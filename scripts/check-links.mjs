import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'parse5';

const root = process.argv[2] ?? 'dist';
function walk(directory) {
  return readdirSync(join(root, directory), { withFileTypes: true }).flatMap(entry => {
    const name = directory + entry.name;
    return entry.isDirectory() ? walk(name + '/') : [name];
  });
}
const files = new Set(walk(''));
const text = file => readFileSync(join(root, file), 'utf8');
function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}
const pages = new Map();
for (const file of files) {
  if (!file.endsWith('.html')) continue;
  const nodes = [...elements(parse(text(file)))].map(node => ({
    name: node.tagName,
    attrs: Object.fromEntries(node.attrs.map(attr => [attr.name, attr.value]))
  }));
  pages.set(file, {nodes, ids: new Set(nodes.map(n => n.attrs.id).filter(Boolean))});
}
const home = new URL(pages.get('index.html').nodes.find(n => n.attrs.rel === 'canonical').attrs.href);
const errors = [];
let checked = 0;
function check(raw, from, url) {
  if (!raw || /^(?:data:|mailto:|tel:)/i.test(raw)) return;
  const dest = new URL(raw, url);
  if (dest.origin !== home.origin) return;
  checked++;
  if (!dest.pathname.startsWith(home.pathname)) {
    errors.push(from + ' links outside base: ' + raw);
    return;
  }
  const suffix = decodeURIComponent(dest.pathname.slice(home.pathname.length));
  const file = !suffix || suffix.endsWith('/') ? suffix + 'index.html' : suffix;
  if (!files.has(file)) errors.push(from + ' missing: ' + raw);
  else if (dest.hash && pages.has(file) && !pages.get(file).ids.has(decodeURIComponent(dest.hash.slice(1)))) {
    errors.push(from + ' missing anchor: ' + raw);
  }
}
for (const [file, {nodes}] of pages) {
  const url = new URL(file.replace(/index\.html$/, ''), home);
  const chinese = file.startsWith('zh/');
  const target = chinese ? file.slice(3) : 'zh/' + file;
  const switchLink = nodes.find(n => n.name === 'a' && n.attrs.class?.split(/\s+/).includes('language-switch'));
  if (pages.has(target)) {
    const expected = new URL(target.replace(/index\.html$/, ''), home).href;
    if (!switchLink || new URL(switchLink.attrs.href, url).href !== expected) {
      errors.push(file + ' has an incorrect language switch');
    }
  } else if (switchLink) {
    errors.push(file + ' offers a missing translation');
  }
  for (const {attrs} of nodes) {
    for (const key of ['href','src']) if (attrs[key]) check(attrs[key], file, url);
    if (attrs.property === 'og:image') check(attrs.content, file, url);
    for (const source of attrs.srcset?.split(',') ?? []) check(source.trim().split(/\s+/)[0], file, url);
  }
}
for (const file of files) {
  if (file.endsWith('.css')) {
    for (const match of text(file).matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) check(match[1], file, new URL(file, home));
  }
  if (file.endsWith('.xml') && file.startsWith('sitemap')) {
    for (const match of text(file).matchAll(/<loc>([^<]+)<\/loc>/g)) check(match[1], file, home);
  }
}
if (errors.length) throw new Error([...new Set(errors)].join('\n'));
console.log('Verified ' + pages.size + ' pages and ' + checked + ' internal references under ' + home.pathname);
