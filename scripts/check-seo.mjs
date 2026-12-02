// Verificação do build (out/): metadados, canonical, hreflang recíproco, JSON-LD, H1, imagens e links internos.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const root = 'out';
const site = 'https://www.taisgb.com.br';
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const pages = walk(root).filter((f) => f.endsWith('index.html') && !f.includes('404') && !f.includes('_not-found') && f !== join(root, 'index.html'));
const errors = [];
const titles = new Map(), descs = new Map();
const urlOf = (f) => '/' + f.slice(root.length + 1).replaceAll('\\', '/').replace(/index\.html$/, '');
const known = new Set(walk(root).map((f) => '/' + f.slice(root.length + 1).replaceAll('\\', '/')));
for (const f of pages) {
  const html = readFileSync(f, 'utf8'); const u = urlOf(f); const err = (m) => errors.push(`${u}: ${m}`);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]; const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!title) err('sem title'); else { if (title.length > 65) err(`title longo (${title.length})`); titles.set(title, [...(titles.get(title) || []), u]); }
  if (!desc) err('sem description'); else { if (desc.length > 165) err(`description longa (${desc.length})`); descs.set(desc, [...(descs.get(desc) || []), u]); }
  const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]; if (canon !== site + u) err(`canonical ${canon}`);
  const alts = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]*)" href="([^"]*)"/g)].map((m) => [m[1], m[2]]);
  const langs = alts.map((a) => a[0]); for (const l of ['pt-BR', 'en', 'x-default']) if (!langs.includes(l)) err(`hreflang ${l} ausente`);
  for (const [, href] of alts) { const p = href.replace(site, ''); if (!known.has(p + 'index.html') && p !== '/') err(`hreflang aponta para página inexistente ${href}`); }
  if (!alts.some(([, h]) => h === site + u)) err('hreflang sem auto-referência');
  const lang = html.match(/<html lang="([^"]*)"/)?.[1]; if (lang !== (u.startsWith('/pt') ? 'pt-BR' : 'en')) err(`html lang=${lang}`);
  for (const p of ['og:title', 'og:description', 'og:url', 'og:image', 'og:locale', 'og:site_name']) if (!html.includes(`property="${p}"`)) err(`falta ${p}`);
  if (!html.includes('twitter:card" content="summary_large_image"')) err('twitter card');
  const h1 = (html.match(/<h1[ >]/g) || []).length; if (h1 !== 1) err(`${h1} h1`);
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];
  if (!blocks.length) err('sem JSON-LD'); for (const b of blocks) { try { JSON.parse(b[1].replace(/\u003c/g, '<')); } catch (e) { err('JSON-LD inválido'); } }
  for (const m of html.matchAll(/<img [^>]*>/g)) { if (!/ alt="[^"]+"/.test(m[0])) err('img sem alt'); if (!/ width=/.test(m[0])) err('img sem width'); }
  for (const m of html.matchAll(/ href="(\/[^"#]*)(#[^"]*)?"/g)) { const p = m[1]; if (p.startsWith('/_next') || p === '/icon.svg') continue; if (!known.has(p + 'index.html') && !known.has(p)) err(`link interno quebrado ${p}`); }
}
for (const [t, us] of titles) if (us.length > 1) errors.push(`title duplicado "${t}": ${us.join(', ')}`);
for (const [d, us] of descs) if (us.length > 1) errors.push(`description duplicada: ${us.join(', ')}`);
const sm = readFileSync(join(root, 'sitemap.xml'), 'utf8'); const locs = [...sm.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
for (const f of pages) if (!locs.includes(site + urlOf(f))) errors.push(`${urlOf(f)}: fora do sitemap`);
for (const l of locs) if (!known.has(l.replace(site, '') + 'index.html')) errors.push(`sitemap aponta para página inexistente ${l}`);
for (const f of ['robots.txt', 'og-default.png', 'icon.svg']) if (!existsSync(join(root, f))) errors.push(`falta ${f}`);
console.log(`${pages.length} páginas, ${locs.length} URLs no sitemap`);
if (errors.length) { console.log(errors.join('\n')); process.exit(1); } else console.log('OK: nenhum problema encontrado');
