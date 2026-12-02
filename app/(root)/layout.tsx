import type { Metadata } from 'next';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/figtree';
import '../globals.css';
import { site, tracking } from '@/content/site';

// Raiz do site: só escolhe o idioma (/pt/ ou /en/). É o x-default do hreflang.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Taís Guimarães | Sites profissionais / Professional websites',
  description: 'Escolha o idioma / Choose your language: Português, English.',
  alternates: {
    canonical: `${site.url}/`,
    languages: { 'pt-BR': `${site.url}/pt/`, en: `${site.url}/en/`, 'x-default': `${site.url}/` },
  },
  icons: { icon: '/icon.svg' },
  ...(tracking.searchConsoleVerification ? { verification: { google: tracking.searchConsoleVerification } } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
