import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ServicePage from '@/components/ServicePage';
import { isLang } from '@/content/i18n';
import { services } from '@/content/services';
import { buildMetadata, paths } from '@/content/seo';

export const dynamicParams = false;

// Esta rota existe só em 'pt' (/pt/servicos/...).
export function generateStaticParams() {
  return services.map((s) => ({ lang: 'pt', slug: s.slug.pt }));
}

const find = (slug: string) => services.find((s) => s.slug.pt === slug);

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  const s = find(slug);
  if (lang !== 'pt' || !isLang(lang) || !s) return {};
  return buildMetadata({
    lang,
    title: s.metaTitle[lang],
    description: s.metaDescription[lang],
    paths: paths.service(s),
  });
}

export default async function Page({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const s = find(slug);
  if (lang !== 'pt' || !isLang(lang) || !s) notFound();
  return <ServicePage lang={lang} service={s} />;
}
