import { dict, type Lang } from '@/content/i18n';
import { site } from '@/content/site';

/** Links de contato. data-track alimenta os eventos de conversão (components/Analytics.tsx). */
export default function ContactLinks({ lang, style }: { lang: Lang; style?: React.CSSProperties }) {
  return (
    <div className="contact-links" style={style}>
      <a href={site.whatsapp} className="btn" target="_blank" rel="noopener noreferrer" data-track="whatsapp">
        {dict[lang].whatsapp}
      </a>
      <a href={`mailto:${site.email}`} data-track="email">
        {site.email}
      </a>
      <a href={site.phoneHref} data-track="phone">
        {site.phone}
      </a>
    </div>
  );
}
