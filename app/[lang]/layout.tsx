import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/figtree';
import '../globals.css';
import Analytics from '@/components/Analytics';
import { dict, isLang, langs } from '@/content/i18n';
import { site, tracking } from '@/content/site';

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export const dynamicParams = false;

// Metadados padrão. Cada página define os seus (title, description, canonical, hreflang, Open Graph).
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  icons: { icon: '/icon.svg' },
  ...(tracking.searchConsoleVerification ? { verification: { google: tracking.searchConsoleVerification } } : {}),
};

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang === 'pt' ? 'pt-BR' : 'en'}>
      <body>
        <a href="#conteudo" className="skip-link">
          {dict[lang].skip}
        </a>
        {children}
        <Analytics gaId={tracking.gaId} />
      </body>
    </html>
  );
}
