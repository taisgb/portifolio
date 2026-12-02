import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import { HeroTitle, Marquee, Browser } from '@/components/Bits';
import { RevealHeading } from '@/components/Reveal';
import CardStack from '@/components/CardStack';
import ProcessLine from '@/components/ProcessLine';
import ContactLinks from '@/components/ContactLinks';
import JsonLd from '@/components/JsonLd';
import { dict, isLang } from '@/content/i18n';
import { site } from '@/content/site';
import { homeFaq } from '@/content/faq';
import { services, servicePath } from '@/content/services';
import { buildMetadata, homeGraph, paths } from '@/content/seo';
import { archive, marquee, projects, skills, steps } from '@/content/projects';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata({
    lang,
    title: dict[lang].metaTitle,
    description: dict[lang].metaDescription,
    paths: paths.home,
    isHome: true,
    image: { url: site.ogImage, alt: dict[lang].metaTitle, width: 1200, height: 630 },
  });
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang];

  return (
    <>
      <JsonLd data={homeGraph(lang)} />
      <section className="hero">
        <Header lang={lang} />
        <div className="container hero-body" id="conteudo">
          <HeroTitle text={t.heroTitle} />
          <div className="hero-foot">
            <p>{t.heroLead}</p>
            <a href="#servicos" className="btn" style={{ ['--shadow' as string]: '#fff' }} data-track="cta-servicos">
              {t.ctaServices}
            </a>
          </div>
        </div>
      </section>

      <Marquee items={marquee} />

      <section id="servicos" className="container section" aria-labelledby="servicos-titulo">
        <RevealHeading className="section-title">
          <span id="servicos-titulo">{t.servicesTitle}</span>
        </RevealHeading>
        <p className="section-lead">{t.servicesLead}</p>
        <div className="skills services">
          {services.map((s) => (
            <Link key={s.id} href={servicePath(s, lang)} className="skill" data-track={`servico-${s.id}`}>
              <h3>{s.name[lang]}</h3>
              <p>{s.short[lang]}</p>
              <span className="skill-more">{t.learnMore}</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="projetos" className="container section" aria-labelledby="projetos-titulo">
        <RevealHeading className="section-title">
          <span id="projetos-titulo">{t.projectsTitle}</span>
        </RevealHeading>
        <CardStack>
          {projects.map((p, i) => (
            <article
              key={p.slug}
              className="card stack-card"
              style={{ ['--bg' as string]: p.color, ['--fg' as string]: p.ink, ['--i' as string]: i }}
            >
              <div>
                <p className="card-kind">
                  {p.kind[lang]}, {p.year}
                </p>
                <h3>{p.name}</h3>
                <p className="card-desc">{p.desc[lang]}</p>
                <dl className="meta">
                  <div>
                    <dt>{t.role}</dt>
                    <dd>{p.role[lang]}</dd>
                  </div>
                  <div>
                    <dt>{t.tech}</dt>
                    <dd>{p.tech.join(', ')}</dd>
                  </div>
                </dl>
                <div className="card-links">
                  <Link href={`/${lang}/cases/${p.slug}/`} className="btn btn-sm">
                    {t.openCase}
                  </Link>
                  {p.url && (
                    <a href={p.url} className="link-strong" target="_blank" rel="noopener noreferrer">
                      {t.visitProject}
                    </a>
                  )}
                </div>
              </div>
              <div className="card-side">
                <Browser
                  src={p.cover}
                  alt={`${p.name}: ${p.headline[lang]}`}
                  lang={lang}
                  label={p.url ? p.url.replace(/^https?:\/\//, '') : p.name}
                />
              </div>
            </article>
          ))}
        </CardStack>
      </section>

      <section className="container section" aria-labelledby="arquivo-titulo">
        <div className="archive">
          <RevealHeading className="section-title">
            <span id="arquivo-titulo">{t.archiveTitle}</span>
          </RevealHeading>
          <div>
            {archive.map((a) => {
              const inner = (
                <>
                  <span className="row-name">{a.name}</span>
                  <span className="row-area">{a.area[lang]}</span>
                  <span className="row-year">{a.year}</span>
                  <span className="row-go">{a.url ? t.visitSite : ''}</span>
                </>
              );
              return a.url ? (
                <a key={a.name} className="row" href={a.url} target="_blank" rel="noopener noreferrer">
                  {inner}
                </a>
              ) : (
                <div key={a.name} className="row">
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container section" aria-labelledby="skills-titulo">
        <RevealHeading className="section-title">
          <span id="skills-titulo">{t.skillsTitle}</span>
        </RevealHeading>
        <p className="section-lead">{t.skillsLead}</p>
        <div className="skills">
          {skills.map((s) => (
            <div key={s.title.pt} className="skill">
              <h3>{s.title[lang]}</h3>
              <p>{s.items[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="sobre" className="container section about" aria-label={t.navAbout}>
        <RevealHeading>{t.aboutLead}</RevealHeading>
        <div className="about-body">
          <p>{t.about1}</p>
          <p>{t.about2}</p>
          <div className="about-links">
            {site.linkedin && (
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            )}
            {site.github && (
              <a href={site.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="container section" aria-labelledby="processo-titulo">
        <RevealHeading className="section-title">
          <span id="processo-titulo">{t.processTitle}</span>
        </RevealHeading>
        <ProcessLine>
          {steps.map((s) => (
            <li key={s.title.pt}>
              <h3>{s.title[lang]}</h3>
              <p>{s.text[lang]}</p>
            </li>
          ))}
        </ProcessLine>
      </section>

      <section className="container section" aria-labelledby="faq-titulo">
        <RevealHeading className="section-title">
          <span id="faq-titulo">{t.faqTitle}</span>
        </RevealHeading>
        <ul className="did faq">
          {homeFaq.map((f) => (
            <li key={f.q.pt}>
              <h3>{f.q[lang]}</h3>
              <p>{f.a[lang]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="contato" className="contact" aria-label={t.navContact}>
        <div className="container">
          <RevealHeading>{t.contactTitle}</RevealHeading>
          <p className="contact-lead">{t.contactLead}</p>
          <ContactLinks lang={lang} />
          <p className="footer">{t.footer}</p>
        </div>
      </section>
    </>
  );
}
