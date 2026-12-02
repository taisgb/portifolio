// Gera public/og-default.png (1200x630) com a paleta do site. Uso: node scripts/make-og-image.mjs
// Fonte: a padrão do renderizador (o Next não lê woff2 aqui). Substitua o PNG por uma arte própria se quiser.
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { ImageResponse } = require('next/dist/compiled/@vercel/og');
const h = (type, style, children) => ({ type, props: { style, children } });

const image = new ImageResponse(
  h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', background: '#1b1b1b', color: '#fff', padding: 72 }, [
    h('div', { display: 'flex', fontSize: 34, fontWeight: 700 }, 'Taís Guimarães'),
    h('div', { display: 'flex', flexDirection: 'column' }, [
      h('div', { display: 'flex', fontSize: 92, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }, 'Sites, landing pages e produtos digitais.'),
      h('div', { display: 'flex', fontSize: 34, marginTop: 28, color: '#ffd23f' }, 'Desenvolvedora de software · Atendimento em todo o Brasil'),
    ]),
    h('div', { display: 'flex', gap: 14 }, [
      h('div', { width: 64, height: 14, background: '#2d5bff', borderRadius: 7 }),
      h('div', { width: 64, height: 14, background: '#ff8fb8', borderRadius: 7 }),
      h('div', { width: 64, height: 14, background: '#1fbf75', borderRadius: 7 }),
      h('div', { width: 64, height: 14, background: '#ffd23f', borderRadius: 7 }),
    ]),
  ]),
  { width: 1200, height: 630 },
);
writeFileSync('public/og-default.png', Buffer.from(await image.arrayBuffer()));
console.log('public/og-default.png criado');
