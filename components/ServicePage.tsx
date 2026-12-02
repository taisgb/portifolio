import Link from 'next/link';
import Header from '@/components/Header';
import { RevealHeading } from '@/components/Reveal';
import ContactLinks from '@/components/ContactLinks';
import JsonLd from '@/components/JsonLd';
import { dict, type Lang } from '@/content/i18n';
import { projects } from '@/content/projects';
import { services, servicePath, type Service } from '@/content/services';
import { paths, serviceGraph } from '@/content/seo';

export default function ServicePage({ lang, service: s }: { lang: Lang; service: Service }) {
  const t = dict[lang];
  const related = projects.filter((p) => p.services.includes(s.id));
  const others = services.filter((x) => x.id !== s.id);

  return (
    <>
      <JsonLd data={serviceGraph(lang, s)} />
      <section className="case-hero" style={{ ['--bg' as string]: s.color, ['--fg' as string]: s.ink }}>
        <Header lang={lang} switchHref={paths.service(s)} />
        <div className="container case-top service-top" id="conteudo">
          <Link href={`/${lang}/#servicos`} className="back">
            {t.breadcrumbServices}
          </Link>
          <h1>{s.heroTitle[lang]}</h1>
          <p className="case-desc">{s.lead[lang]}</p>
        </div>
      </section>

      <section className="container case-block" aria-label={t.forWhoTitle}>
        <RevealHeading>{t.forWhoTitle}</RevealHeading>
        <div className="case-block-body">
          <ul className="did">
            {s.forWho[lang].map((item) => (
              <li key={item}>
                <p>{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container case-block" aria-label={t.includesTitle}>
        <RevealHeading>{t.includesTitle}</RevealHeading>
        <div className="case-block-body">
          <ul className="did">
            {s.includes.map((item) => (
              <li key={item.title.pt}>
                <h3>{item.title[lang]}</h3>
                <p>{item.text[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container case-block" aria-label={t.stepsTitle}>
        <RevealHeading>{t.stepsTitle}</RevealHeading>
        <div className="case-block-body">
          <ol className="did">
            {s.steps.map((item) => (
              <li key={item.title.pt}>
                <h3>{item.title[lang]}</h3>
                <p>{item.text[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {s.note && (
        <section className="container case-block" aria-label={t.noteTitle}>
          <RevealHeading>{t.noteTitle}</RevealHeading>
          <div className="case-block-body">
            <p style={{ fontSize: 22 }}>{s.note[lang]}</p>
          </div>
        </section>
      )}

      <section className="container case-block" aria-label={t.faqTitle}>
        <RevealHeading>{t.faqTitle}</RevealHeading>
        <div className="case-block-body">
          <ul className="did faq">
            {s.faq.map((f) => (
              <li key={f.q.pt}>
                <h3>{f.q[lang]}</h3>
                <p>{f.a[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container case-block" aria-label={t.relatedTitle}>
          <RevealHeading>{t.relatedTitle}</RevealHeading>
          <div className="case-block-body">
            <ul className="did">
              {related.map((p) => (
                <li key={p.slug}>
                  <h3>
                    <Link href={`/${lang}/cases/${p.slug}/`}>{p.name}</Link>
                  </h3>
                  <p>{p.desc[lang]}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="container case-block" aria-label={t.otherServicesTitle}>
        <RevealHeading>{t.otherServicesTitle}</RevealHeading>
        <div className="case-block-body">
          <ul className="did">
            {others.map((o) => (
              <li key={o.id}>
                <h3>
                  <Link href={servicePath(o, lang)}>{o.name[lang]}</Link>
                </h3>
                <p>{o.short[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="contact" aria-label={t.navContact}>
        <div className="container">
          <RevealHeading>{t.quoteTitle}</RevealHeading>
          <p className="contact-lead">{t.quoteLead}</p>
          <ContactLinks lang={lang} />
          <p className="footer">{t.footer}</p>
        </div>
      </section>
    </>
  );
}
