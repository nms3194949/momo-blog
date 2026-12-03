// 建置後檢查站內連結：找出指向不存在頁面的連結（例如連到還沒上架的排程文章）
// 只發警告、不擋部署；GitHub Actions 會把結果顯示成黃色警告
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = 'dist', BASE = '/momo-blog';
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); });
walk(ROOT);

const bad = new Map();
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  const dir = relative(ROOT, file).replace(/index\.html$/, '').replace(/\\/g, '/');
  const pageUrl = `https://x${BASE}/${dir}`;
  for (const [, href] of html.matchAll(/href="([^"#?]+)/g)) {
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(href)) continue;
    const u = new URL(href, pageUrl).pathname;
    if (!u.startsWith(BASE)) continue;
    const rel = decodeURIComponent(u.slice(BASE.length)).replace(/^\//, '');
    const t = join(ROOT, rel);
    const ok = (existsSync(t) && statSync(t).isFile()) || existsSync(join(t, 'index.html'));
    if (!ok) { if (!bad.has(u)) bad.set(u, new Set()); bad.get(u).add(relative(ROOT, file)); }
  }
}
for (const [u, from] of bad) console.log(`::warning::站內連結找不到頁面：${decodeURIComponent(u)}（出現在 ${[...from].slice(0, 3).join('、')}）`);
console.log(`檢查 ${files.length} 頁，找不到的連結 ${bad.size} 個`);
