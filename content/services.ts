import type { L } from './i18n';

/**
 * Serviços oferecidos. Cada serviço vira uma página em /pt/servicos/<slug.pt>/ e /en/services/<slug.en>/.
 * Regras deste arquivo: só descreva o que realmente é entregue. Sem promessa de posição no Google,
 * sem números, clientes ou resultados que não possam ser comprovados.
 */

export type LL = { pt: string[]; en: string[] };

export type Service = {
  id: string; // usado em content/projects.ts (campo services)
  slug: L; // endereço em cada idioma
  name: L;
  metaTitle: L; // até ~60 caracteres
  metaDescription: L; // até ~160 caracteres
  short: L; // resumo do cartão na home
  heroTitle: L; // H1
  lead: L;
  forWho: LL;
  includes: { title: L; text: L }[];
  steps: { title: L; text: L }[];
  note?: L; // limites e transparência
  faq: { q: L; a: L }[];
  color: string;
  ink: string;
};

export const services: Service[] = [
  {
    id: 'sites-profissionais',
    slug: { pt: 'criacao-de-sites-profissionais', en: 'professional-website-development' },
    name: { pt: 'Criação de sites profissionais', en: 'Professional website development' },
    metaTitle: { pt: 'Criação de Sites Profissionais | Taís Guimarães', en: 'Professional Website Development | Taís Guimarães' },
    metaDescription: {
      pt: 'Criação de sites profissionais rápidos, responsivos e preparados para buscadores, por uma desenvolvedora de software. Atendimento em todo o Brasil.',
      en: 'Professional websites that are fast, responsive and search-ready, built by a software developer. Available for projects across Brazil.',
    },
    short: {
      pt: 'Sites institucionais e de serviços, rápidos, responsivos e estruturados para aparecer em buscas.',
      en: 'Business and service websites that are fast, responsive and structured to be found in search.',
    },
    heroTitle: { pt: 'Criação de sites profissionais', en: 'Professional website development' },
    lead: {
      pt: 'Um site claro, rápido e bem estruturado ajuda quem pesquisa a entender o que você faz e a entrar em contato. Desenvolvo o projeto do conteúdo ao código, com atendimento em todo o Brasil.',
      en: 'A clear, fast and well-structured website helps people understand what you do and get in touch. I build it from content to code, working with clients across Brazil.',
    },
    forWho: {
      pt: [
        'Profissionais liberais e consultórios que precisam de uma presença digital confiável.',
        'Pequenas e médias empresas sem site ou com um site que não representa o negócio.',
        'Associações, eventos e organizações que precisam organizar muito conteúdo.',
      ],
      en: [
        'Independent professionals and practices that need a trustworthy online presence.',
        'Small and mid-sized companies with no website, or one that no longer represents the business.',
        'Associations, events and organizations that need to organize a lot of content.',
      ],
    },
    includes: [
      { title: { pt: 'Estrutura de páginas e conteúdo', en: 'Page and content structure' }, text: { pt: 'Definição das páginas, da navegação e do que cada uma precisa responder.', en: 'Defining the pages, the navigation and what each page needs to answer.' } },
      { title: { pt: 'Design responsivo', en: 'Responsive design' }, text: { pt: 'Layout que funciona em celular, tablet e computador.', en: 'A layout that works on mobile, tablet and desktop.' } },
      { title: { pt: 'Desenvolvimento sob medida ou em WordPress', en: 'Custom build or WordPress' }, text: { pt: 'Escolho a tecnologia pelo contexto do projeto e pela facilidade de manutenção, não por modismo.', en: 'I choose the technology based on the project and how easy it is to maintain, not on trends.' } },
      { title: { pt: 'Base de SEO técnico', en: 'Technical SEO foundation' }, text: { pt: 'Títulos, descrições, URLs, mapa do site, dados estruturados e desempenho cuidados desde o início.', en: 'Titles, descriptions, URLs, sitemap, structured data and performance handled from the start.' } },
      { title: { pt: 'Medição preparada', en: 'Measurement ready' }, text: { pt: 'Configuração para acompanhar indexação no Google Search Console e contatos no analytics.', en: 'Setup to track indexing in Google Search Console and enquiries in analytics.' } },
    ],
    steps: [
      { title: { pt: 'Conversa inicial', en: 'Initial conversation' }, text: { pt: 'Entendo o negócio, o público e o que o site precisa fazer.', en: 'I learn about the business, the audience and what the site needs to do.' } },
      { title: { pt: 'Estrutura e conteúdo', en: 'Structure and content' }, text: { pt: 'Organizamos páginas, textos e prioridades antes do design.', en: 'We organize pages, copy and priorities before design.' } },
      { title: { pt: 'Design e desenvolvimento', en: 'Design and development' }, text: { pt: 'Construção com revisões, testes em dispositivos e ajustes.', en: 'Building with reviews, device testing and adjustments.' } },
      { title: { pt: 'Publicação e acompanhamento', en: 'Launch and follow-up' }, text: { pt: 'Publicação, envio do mapa do site ao Google e orientação para manter o site.', en: 'Launch, sitemap submission to Google and guidance on maintaining the site.' } },
    ],
    note: {
      pt: 'Prazo e investimento dependem do escopo. Eles são definidos depois de entender o projeto.',
      en: 'Timeline and investment depend on scope and are defined after understanding the project.',
    },
    faq: [
      { q: { pt: 'Você atende empresas fora de Salvador?', en: 'Do you work with companies outside Salvador?' }, a: { pt: 'Sim. O atendimento é remoto e nacional. Reuniões e entregas acontecem por vídeo, mensagens e e-mail.', en: 'Yes. Work is remote and national. Meetings and deliveries happen by video, messages and email.' } },
      { q: { pt: 'Vocês usam WordPress ou código sob medida?', en: 'Do you use WordPress or custom code?' }, a: { pt: 'Depende do projeto. WordPress costuma servir bem quando a equipe vai editar conteúdo com frequência. Código sob medida faz sentido quando há regras ou interfaces específicas.', en: 'It depends on the project. WordPress often works well when the team edits content frequently. Custom code makes sense when there are specific rules or interfaces.' } },
      { q: { pt: 'O site já sai otimizado para o Google?', en: 'Will the site be optimized for Google from day one?' }, a: { pt: 'Ele sai com a base técnica correta de SEO. Posição nos resultados depende também de conteúdo, concorrência e tempo, e ninguém pode garantir um ranking.', en: 'It launches with a correct technical SEO foundation. Rankings also depend on content, competition and time, and no one can guarantee a position.' } },
    ],
    color: '#2D5BFF',
    ink: '#FFFFFF',
  },
  {
    id: 'landing-pages',
    slug: { pt: 'landing-pages-personalizadas', en: 'custom-landing-pages' },
    name: { pt: 'Landing pages personalizadas', en: 'Custom landing pages' },
    metaTitle: { pt: 'Landing Pages Personalizadas | Taís Guimarães', en: 'Custom Landing Pages | Taís Guimarães' },
    metaDescription: {
      pt: 'Landing pages personalizadas para campanhas, eventos e serviços: rápidas, responsivas e com foco em levar o visitante a entrar em contato.',
      en: 'Custom landing pages for campaigns, events and services: fast, responsive and focused on getting visitors to get in touch.',
    },
    short: {
      pt: 'Páginas focadas em uma única ação, para campanhas, eventos e lançamentos de serviços.',
      en: 'Pages focused on a single action, for campaigns, events and service launches.',
    },
    heroTitle: { pt: 'Landing pages personalizadas', en: 'Custom landing pages' },
    lead: {
      pt: 'Uma landing page tem um objetivo só: levar a pessoa a uma ação, como pedir um orçamento, se inscrever ou falar no WhatsApp. Crio páginas sob medida, sem templates genéricos.',
      en: 'A landing page has one job: moving a person to one action, such as requesting a quote, signing up or messaging on WhatsApp. I build tailored pages, not generic templates.',
    },
    forWho: {
      pt: [
        'Quem vai divulgar um serviço, evento ou campanha e precisa de uma página dedicada.',
        'Negócios que anunciam e querem uma página de destino mais clara do que a home do site.',
        'Eventos e congressos que precisam reunir programação, palestrantes e inscrição.',
      ],
      en: [
        'Anyone promoting a service, event or campaign who needs a dedicated page.',
        'Businesses that run ads and want a clearer destination than the site home page.',
        'Events and conferences that need to gather the schedule, speakers and registration.',
      ],
    },
    includes: [
      { title: { pt: 'Mensagem e estrutura da página', en: 'Message and page structure' }, text: { pt: 'Ordem das seções, textos e chamadas para ação pensados para um único objetivo.', en: 'Section order, copy and calls to action designed around a single goal.' } },
      { title: { pt: 'Design personalizado e responsivo', en: 'Custom, responsive design' }, text: { pt: 'Identidade visual respeitada e leitura confortável no celular.', en: 'Your visual identity respected and comfortable reading on mobile.' } },
      { title: { pt: 'Velocidade de carregamento', en: 'Loading speed' }, text: { pt: 'Imagens otimizadas e código enxuto para não perder visitantes na espera.', en: 'Optimized images and lean code so visitors are not lost while waiting.' } },
      { title: { pt: 'Formulário, WhatsApp e e-mail', en: 'Form, WhatsApp and email' }, text: { pt: 'Canais de contato ligados à página, com eventos de conversão para medir os contatos.', en: 'Contact channels connected to the page, with conversion events to measure enquiries.' } },
      { title: { pt: 'SEO e compartilhamento', en: 'SEO and sharing' }, text: { pt: 'Metadados, imagem de compartilhamento e dados estruturados adequados à página.', en: 'Metadata, sharing image and structured data suited to the page.' } },
    ],
    steps: [
      { title: { pt: 'Objetivo e público', en: 'Goal and audience' }, text: { pt: 'Definimos a ação principal e quem precisa ser convencido.', en: 'We define the main action and who needs to be convinced.' } },
      { title: { pt: 'Conteúdo da página', en: 'Page content' }, text: { pt: 'Estruturamos textos e provas reais que você já possui.', en: 'We structure the copy and the real proof you already have.' } },
      { title: { pt: 'Desenvolvimento', en: 'Development' }, text: { pt: 'Construção e testes em diferentes telas.', en: 'Build and testing across different screens.' } },
      { title: { pt: 'Publicação e medição', en: 'Launch and measurement' }, text: { pt: 'Página no ar com os eventos de contato configurados.', en: 'Page live with enquiry events configured.' } },
    ],
    note: {
      pt: 'Depoimentos, números e resultados só entram na página se forem reais e você puder comprová-los.',
      en: 'Testimonials, numbers and results only go on the page if they are real and you can back them up.',
    },
    faq: [
      { q: { pt: 'Qual a diferença entre landing page e site?', en: 'What is the difference between a landing page and a website?' }, a: { pt: 'O site apresenta o negócio inteiro, em várias páginas. A landing page é uma página única, focada em uma ação, normalmente usada em campanhas ou lançamentos.', en: 'A website presents the whole business across several pages. A landing page is a single page focused on one action, typically used for campaigns or launches.' } },
      { q: { pt: 'A landing page pode aparecer no Google?', en: 'Can a landing page show up on Google?' }, a: { pt: 'Pode, desde que tenha conteúdo útil e boa estrutura técnica. Para campanhas pagas, ela também funciona como página de destino.', en: 'It can, as long as it has useful content and a sound technical structure. For paid campaigns it also works as the destination page.' } },
    ],
    color: '#FFD23F',
    ink: '#1B1B1B',
  },
  {
    id: 'modernizacao-de-sites',
    slug: { pt: 'modernizacao-de-sites', en: 'website-redesign-and-modernization' },
    name: { pt: 'Modernização de sites', en: 'Website modernization' },
    metaTitle: { pt: 'Modernização de Sites | Taís Guimarães', en: 'Website Modernization | Taís Guimarães' },
    metaDescription: {
      pt: 'Modernização de sites antigos ou lentos: novo design, estrutura de conteúdo, desempenho e SEO técnico, preservando o que já funciona. Todo o Brasil.',
      en: 'Modernizing outdated or slow websites: new design, content structure, performance and technical SEO while keeping what already works. Across Brazil.',
    },
    short: {
      pt: 'Atualização de sites antigos, lentos ou desorganizados, sem perder o que já funciona.',
      en: 'Updating old, slow or disorganized websites without losing what already works.',
    },
    heroTitle: { pt: 'Modernização de sites', en: 'Website modernization' },
    lead: {
      pt: 'Nem todo site precisa ser refeito do zero. Avalio o que já existe, preservo conteúdo e endereços que têm valor e atualizo design, estrutura e desempenho.',
      en: 'Not every website needs to start from scratch. I review what exists, keep content and URLs that have value, and update design, structure and performance.',
    },
    forWho: {
      pt: [
        'Sites que não funcionam bem no celular.',
        'Páginas lentas, difíceis de atualizar ou com aparência desatualizada.',
        'Sites que precisam de nova organização de conteúdo, mas já têm histórico no Google.',
      ],
      en: [
        'Websites that do not work well on mobile.',
        'Slow pages that are hard to update or look outdated.',
        'Sites that need their content reorganized but already have history on Google.',
      ],
    },
    includes: [
      { title: { pt: 'Diagnóstico do site atual', en: 'Review of the current site' }, text: { pt: 'Levantamento de páginas, desempenho, estrutura e problemas técnicos.', en: 'An inventory of pages, performance, structure and technical problems.' } },
      { title: { pt: 'Reorganização de conteúdo e navegação', en: 'Content and navigation reorganization' }, text: { pt: 'Páginas e menus reorganizados para quem visita encontrar o que procura.', en: 'Pages and menus reorganized so visitors find what they are looking for.' } },
      { title: { pt: 'Novo design responsivo', en: 'New responsive design' }, text: { pt: 'Atualização visual mantendo a identidade da marca.', en: 'A visual update that keeps the brand identity.' } },
      { title: { pt: 'Preservação de endereços e redirecionamentos', en: 'URL preservation and redirects' }, text: { pt: 'Redirecionamentos para evitar perda de páginas já indexadas quando os endereços mudam.', en: 'Redirects to avoid losing already indexed pages when addresses change.' } },
      { title: { pt: 'Desempenho e SEO técnico', en: 'Performance and technical SEO' }, text: { pt: 'Imagens, código, metadados e dados estruturados revisados.', en: 'Images, code, metadata and structured data reviewed.' } },
    ],
    steps: [
      { title: { pt: 'Diagnóstico', en: 'Review' }, text: { pt: 'Análise do site, do conteúdo e dos objetivos.', en: 'Analysis of the site, its content and goals.' } },
      { title: { pt: 'Plano de migração', en: 'Migration plan' }, text: { pt: 'O que fica, o que muda e quais endereços precisam de redirecionamento.', en: 'What stays, what changes and which URLs need redirects.' } },
      { title: { pt: 'Implementação', en: 'Implementation' }, text: { pt: 'Novo site construído e testado antes de substituir o atual.', en: 'The new site is built and tested before replacing the current one.' } },
      { title: { pt: 'Verificação pós-publicação', en: 'Post-launch checks' }, text: { pt: 'Conferência de indexação e erros no Search Console.', en: 'Checking indexing and errors in Search Console.' } },
    ],
    note: {
      pt: 'Uma migração mal feita pode derrubar páginas do Google. Por isso o plano de redirecionamentos vem antes do novo site.',
      en: 'A poorly done migration can drop pages from Google, which is why the redirect plan comes before the new site.',
    },
    faq: [
      { q: { pt: 'Vou perder meu posicionamento no Google ao modernizar o site?', en: 'Will I lose my Google visibility when modernizing the site?' }, a: { pt: 'O risco existe em qualquer migração e é reduzido com planejamento: preservar conteúdo útil, manter ou redirecionar endereços e acompanhar o Search Console depois. Não é possível garantir que nada oscile.', en: 'The risk exists in any migration and is reduced with planning: keeping useful content, keeping or redirecting URLs and monitoring Search Console afterwards. It is not possible to guarantee zero fluctuation.' } },
      { q: { pt: 'Posso continuar usando meu WordPress?', en: 'Can I keep using my WordPress site?' }, a: { pt: 'Em muitos casos sim. Dá para renovar o tema, limpar plugins e melhorar desempenho sem trocar de plataforma.', en: 'In many cases yes. You can renew the theme, clean up plugins and improve performance without switching platforms.' } },
    ],
    color: '#FF8FB8',
    ink: '#1B1B1B',
  },
  {
    id: 'seo-tecnico-e-local',
    slug: { pt: 'seo-tecnico-e-local', en: 'technical-and-local-seo' },
    name: { pt: 'SEO técnico e local', en: 'Technical and local SEO' },
    metaTitle: { pt: 'SEO Técnico e Local para Sites | Taís Guimarães', en: 'Technical and Local SEO for Websites | Taís Guimarães' },
    metaDescription: {
      pt: 'SEO técnico e local para sites: indexação, sitemap, dados estruturados, desempenho e presença em buscas locais. Atendimento em todo o Brasil.',
      en: 'Technical and local SEO for websites: indexing, sitemap, structured data, performance and local search presence. Available across Brazil.',
    },
    short: {
      pt: 'Auditoria e correção técnica para o Google rastrear, entender e exibir seu site, inclusive em buscas locais.',
      en: 'Technical audit and fixes so Google can crawl, understand and show your site, including in local searches.',
    },
    heroTitle: { pt: 'SEO técnico e local', en: 'Technical and local SEO' },
    lead: {
      pt: 'Antes de conteúdo e links, o site precisa estar acessível e compreensível para os buscadores. Faço a parte técnica no código e organizo a presença local quando ela é relevante para o seu negócio.',
      en: 'Before content and links, a site has to be accessible and understandable to search engines. I handle the technical side in code and organize local presence when it is relevant to your business.',
    },
    forWho: {
      pt: [
        'Sites que não aparecem no Google ou têm páginas importantes fora do índice.',
        'Negócios que atendem uma cidade ou região e dependem de buscas locais.',
        'Quem vai lançar ou reformar um site e quer evitar erros técnicos de SEO.',
      ],
      en: [
        'Sites that do not appear on Google or have important pages missing from the index.',
        'Businesses serving a city or region that depend on local searches.',
        'Anyone launching or rebuilding a site who wants to avoid technical SEO mistakes.',
      ],
    },
    includes: [
      { title: { pt: 'Auditoria técnica', en: 'Technical audit' }, text: { pt: 'Rastreamento, indexação, robots.txt, sitemap XML, canonical, redirecionamentos e erros.', en: 'Crawling, indexing, robots.txt, XML sitemap, canonicals, redirects and errors.' } },
      { title: { pt: 'Metadados e estrutura semântica', en: 'Metadata and semantic structure' }, text: { pt: 'Títulos, descrições, hierarquia de títulos, imagens e links internos.', en: 'Titles, descriptions, heading hierarchy, images and internal links.' } },
      { title: { pt: 'Dados estruturados (JSON-LD)', en: 'Structured data (JSON-LD)' }, text: { pt: 'Marcações compatíveis com o conteúdo real das páginas.', en: 'Markup that matches the actual content of the pages.' } },
      { title: { pt: 'Desempenho e Core Web Vitals', en: 'Performance and Core Web Vitals' }, text: { pt: 'Imagens, fontes, scripts e layout estável.', en: 'Images, fonts, scripts and a stable layout.' } },
      { title: { pt: 'SEO local', en: 'Local SEO' }, text: { pt: 'Páginas e dados consistentes com o seu Perfil da Empresa no Google, quando o negócio for elegível.', en: 'Pages and data consistent with your Google Business Profile, when the business is eligible.' } },
      { title: { pt: 'Search Console e analytics', en: 'Search Console and analytics' }, text: { pt: 'Verificação do site, envio de sitemap e eventos de conversão.', en: 'Site verification, sitemap submission and conversion events.' } },
    ],
    steps: [
      { title: { pt: 'Auditoria', en: 'Audit' }, text: { pt: 'Levantamento dos problemas, por ordem de impacto.', en: 'A list of problems, ordered by impact.' } },
      { title: { pt: 'Plano', en: 'Plan' }, text: { pt: 'Prioridades e o que será corrigido por mim ou pela sua equipe.', en: 'Priorities and what I will fix versus what your team will.' } },
      { title: { pt: 'Implementação', en: 'Implementation' }, text: { pt: 'Correções no código e na configuração do site.', en: 'Fixes in code and site configuration.' } },
      { title: { pt: 'Acompanhamento', en: 'Monitoring' }, text: { pt: 'Conferência da indexação e dos erros no Search Console.', en: 'Checking indexing and errors in Search Console.' } },
    ],
    note: {
      pt: 'SEO não tem resultado imediato nem garantido. Posicionamento depende de qualidade do conteúdo, concorrência e tempo. Meu trabalho é remover barreiras técnicas e organizar o site para ser entendido.',
      en: 'SEO has no immediate or guaranteed result. Rankings depend on content quality, competition and time. My work is to remove technical barriers and organize the site so it can be understood.',
    },
    faq: [
      { q: { pt: 'O que é SEO técnico?', en: 'What is technical SEO?' }, a: { pt: 'É o conjunto de ajustes que permitem ao Google encontrar, ler e indexar as páginas do site: estrutura de código, velocidade, mapa do site, endereços e dados estruturados.', en: 'It is the set of adjustments that let Google find, read and index a site\'s pages: code structure, speed, sitemap, URLs and structured data.' } },
      { q: { pt: 'Preciso de SEO local se atendo o Brasil todo?', en: 'Do I need local SEO if I serve all of Brazil?' }, a: { pt: 'Nem sempre. Se você atende em qualquer lugar, o foco é o SEO geral. O SEO local ajuda quando há uma cidade ou região em que você quer ser encontrado, como Salvador.', en: 'Not always. If you serve anywhere, the focus is general SEO. Local SEO helps when there is a city or region where you want to be found, such as Salvador.' } },
      { q: { pt: 'Você garante primeira página no Google?', en: 'Do you guarantee a first-page ranking on Google?' }, a: { pt: 'Não. Ninguém pode garantir isso, porque o Google decide a ordem dos resultados. Entrego melhorias técnicas e de estrutura que aumentam as chances de o site ser bem entendido.', en: 'No. No one can, because Google decides the order of results. I deliver technical and structural improvements that increase the chances of the site being well understood.' } },
    ],
    color: '#1FBF75',
    ink: '#1B1B1B',
  },
  {
    id: 'aeo-geo-busca-com-ia',
    slug: { pt: 'aeo-geo-visibilidade-em-buscas-com-ia', en: 'ai-search-visibility-aeo-geo' },
    name: { pt: 'AEO e GEO: visibilidade em buscas com IA', en: 'AEO and GEO: AI search visibility' },
    metaTitle: { pt: 'AEO e GEO: Visibilidade em Buscas com IA | Taís Guimarães', en: 'AEO and GEO: AI Search Visibility | Taís Guimarães' },
    metaDescription: {
      pt: 'AEO e GEO na prática: conteúdo claro, dados estruturados e base técnica para seu site ser entendido por buscadores e respostas geradas por IA.',
      en: 'AEO and GEO in practice: clear content, structured data and a technical base so your site is understood by search engines and AI-generated answers.',
    },
    short: {
      pt: 'Conteúdo e estrutura pensados para serem compreendidos por buscadores e por respostas geradas por IA.',
      en: 'Content and structure designed to be understood by search engines and AI-generated answers.',
    },
    heroTitle: { pt: 'AEO e GEO: visibilidade em buscas com IA', en: 'AEO and GEO: AI search visibility' },
    lead: {
      pt: 'Cada vez mais pessoas buscam respostas em recursos de IA dos buscadores e em assistentes. AEO (otimização para mecanismos de resposta) e GEO (otimização para mecanismos generativos) reforçam o que já vale no SEO: conteúdo útil, claro e tecnicamente acessível.',
      en: 'More and more people look for answers in AI features of search engines and in assistants. AEO (answer engine optimization) and GEO (generative engine optimization) reinforce what already works in SEO: useful, clear and technically accessible content.',
    },
    forWho: {
      pt: [
        'Negócios que querem explicar bem o que fazem, para pessoas e para sistemas de busca.',
        'Quem já tem um site e quer revisar conteúdo e estrutura para perguntas reais dos clientes.',
        'Sites novos que querem nascer com essa organização.',
      ],
      en: [
        'Businesses that want to explain well what they do, to people and to search systems.',
        'Anyone with an existing site who wants to review content and structure against real customer questions.',
        'New sites that want to start with this organization.',
      ],
    },
    includes: [
      { title: { pt: 'Mapeamento de perguntas reais', en: 'Mapping real questions' }, text: { pt: 'Perguntas que seus clientes fazem antes de contratar, respondidas de forma direta nas páginas.', en: 'The questions your customers ask before hiring, answered directly on the pages.' } },
      { title: { pt: 'Conteúdo claro e verificável', en: 'Clear, verifiable content' }, text: { pt: 'Páginas com autoria, escopo e informações do negócio fáceis de localizar e conferir.', en: 'Pages with authorship, scope and business details that are easy to find and verify.' } },
      { title: { pt: 'Dados estruturados fiéis ao conteúdo', en: 'Structured data faithful to the content' }, text: { pt: 'JSON-LD que descreve apenas o que existe visível na página.', en: 'JSON-LD that describes only what is visible on the page.' } },
      { title: { pt: 'Acesso para rastreadores', en: 'Crawler access' }, text: { pt: 'Páginas renderizadas em HTML, sitemap e robots.txt configurados com critério.', en: 'HTML-rendered pages, with sitemap and robots.txt configured carefully.' } },
      { title: { pt: 'Medição', en: 'Measurement' }, text: { pt: 'Acompanhamento do que é possível medir: indexação, buscas e contatos recebidos.', en: 'Tracking what can be measured: indexing, searches and enquiries received.' } },
    ],
    steps: [
      { title: { pt: 'Levantamento', en: 'Discovery' }, text: { pt: 'Serviços, público e dúvidas mais comuns.', en: 'Services, audience and the most common questions.' } },
      { title: { pt: 'Estrutura de conteúdo', en: 'Content structure' }, text: { pt: 'Páginas e perguntas respondidas com clareza.', en: 'Pages and questions answered clearly.' } },
      { title: { pt: 'Implementação técnica', en: 'Technical implementation' }, text: { pt: 'Marcação semântica, dados estruturados e rastreabilidade.', en: 'Semantic markup, structured data and crawlability.' } },
      { title: { pt: 'Revisão contínua', en: 'Ongoing review' }, text: { pt: 'Ajustes conforme o site é indexado e recebe contatos.', en: 'Adjustments as the site gets indexed and receives enquiries.' } },
    ],
    note: {
      pt: 'Não existe marcação ou arquivo que force um site a ser citado por uma IA. As recomendações oficiais do Google para recursos de IA são as mesmas do SEO: conteúdo útil, acessível e tecnicamente correto.',
      en: 'No markup or file can force an AI to cite a site. Google\'s official guidance for its AI features is the same as for SEO: useful, accessible and technically sound content.',
    },
    faq: [
      { q: { pt: 'O que é AEO?', en: 'What is AEO?' }, a: { pt: 'Answer Engine Optimization: organizar o conteúdo para responder perguntas de forma direta, de modo que buscadores e assistentes consigam extrair a resposta.', en: 'Answer Engine Optimization: organizing content to answer questions directly so search engines and assistants can extract the answer.' } },
      { q: { pt: 'O que é GEO?', en: 'What is GEO?' }, a: { pt: 'Generative Engine Optimization: preparar o conteúdo e o site para serem entendidos e usados como fonte por sistemas que geram respostas com IA.', en: 'Generative Engine Optimization: preparing content and the site to be understood and used as a source by systems that generate answers with AI.' } },
      { q: { pt: 'Você garante que minha empresa será citada por uma IA?', en: 'Do you guarantee my company will be cited by an AI?' }, a: { pt: 'Não. As respostas de IA variam e não há controle direto sobre elas. O que se faz é aumentar a clareza, a confiabilidade e o acesso técnico ao conteúdo.', en: 'No. AI answers vary and there is no direct control over them. What can be done is to improve clarity, reliability and technical access to the content.' } },
    ],
    color: '#2D5BFF',
    ink: '#FFFFFF',
  },
  {
    id: 'perfil-da-empresa-no-google',
    slug: { pt: 'perfil-da-empresa-no-google', en: 'google-business-profile-setup' },
    name: { pt: 'Perfil da Empresa no Google', en: 'Google Business Profile' },
    metaTitle: { pt: 'Perfil da Empresa no Google: Configuração | Taís Guimarães', en: 'Google Business Profile Setup | Taís Guimarães' },
    metaDescription: {
      pt: 'Configuração e otimização do Perfil da Empresa no Google conforme as diretrizes oficiais, alinhada ao seu site para buscas locais. Atendimento nacional.',
      en: 'Setup and optimization of your Google Business Profile following official guidelines, aligned with your website for local search. Available across Brazil.',
    },
    short: {
      pt: 'Criação, configuração e otimização do perfil, conforme as diretrizes do Google, conectado ao seu site.',
      en: 'Creating, configuring and optimizing the profile according to Google guidelines, connected to your website.',
    },
    heroTitle: { pt: 'Perfil da Empresa no Google', en: 'Google Business Profile' },
    lead: {
      pt: 'O Perfil da Empresa é o cartão do seu negócio no Google Pesquisa e no Maps. Configuro e organizo o perfil com informações corretas e consistentes com o seu site, seguindo as diretrizes oficiais.',
      en: 'The Business Profile is your business card on Google Search and Maps. I set it up and organize it with accurate information that is consistent with your website, following the official guidelines.',
    },
    forWho: {
      pt: [
        'Negócios que atendem clientes presencialmente ou em uma área de atuação definida.',
        'Profissionais que querem ser encontrados por buscas como "serviço + cidade".',
        'Quem já tem um perfil e precisa corrigir informações ou resolver pendências.',
      ],
      en: [
        'Businesses that serve customers in person or in a defined service area.',
        'Professionals who want to be found for searches like "service + city".',
        'Anyone with an existing profile who needs to fix information or resolve issues.',
      ],
    },
    includes: [
      { title: { pt: 'Verificação de elegibilidade', en: 'Eligibility check' }, text: { pt: 'Conferência se o negócio atende às regras do Google para ter um perfil.', en: 'Checking whether the business meets Google\'s rules for having a profile.' } },
      { title: { pt: 'Informações consistentes', en: 'Consistent information' }, text: { pt: 'Nome, categorias, serviços, horários, contato e área de atendimento iguais aos do site.', en: 'Name, categories, services, hours, contact and service area matching the website.' } },
      { title: { pt: 'Serviços, descrição e fotos', en: 'Services, description and photos' }, text: { pt: 'Preenchimento com informações reais, sem termos genéricos ou promessas.', en: 'Filled in with real information, without generic terms or promises.' } },
      { title: { pt: 'Conexão com o site', en: 'Link to the website' }, text: { pt: 'Link para a página certa, com parâmetros para medir os acessos que vêm do perfil.', en: 'A link to the right page, with parameters to measure visits that come from the profile.' } },
      { title: { pt: 'Orientação de manutenção', en: 'Maintenance guidance' }, text: { pt: 'Como responder avaliações e manter as informações atualizadas.', en: 'How to respond to reviews and keep information up to date.' } },
    ],
    steps: [
      { title: { pt: 'Análise do negócio', en: 'Business review' }, text: { pt: 'Tipo de atendimento e elegibilidade.', en: 'Type of service and eligibility.' } },
      { title: { pt: 'Configuração', en: 'Setup' }, text: { pt: 'Criação ou ajuste do perfil com os dados reais do negócio.', en: 'Creating or adjusting the profile with the business\'s real data.' } },
      { title: { pt: 'Verificação', en: 'Verification' }, text: { pt: 'Acompanho o processo de verificação pedido pelo Google, feito por você.', en: 'I follow the verification process requested by Google, which you complete.' } },
      { title: { pt: 'Alinhamento com o site', en: 'Alignment with the website' }, text: { pt: 'Páginas, dados estruturados e perfil coerentes entre si.', en: 'Pages, structured data and profile consistent with each other.' } },
    ],
    note: {
      pt: 'O Google exige que o negócio tenha contato presencial com clientes ou atenda uma área definida, e a verificação é feita pelo próprio responsável. Não crio avaliações, endereços fictícios nem posiciono perfis de forma artificial.',
      en: 'Google requires the business to have in-person contact with customers or to serve a defined area, and verification is completed by the owner. I do not create reviews or fake addresses or boost profiles artificially.',
    },
    faq: [
      { q: { pt: 'Todo negócio pode ter um Perfil da Empresa?', en: 'Can any business have a Business Profile?' }, a: { pt: 'Não. O Google define regras de elegibilidade. Negócios exclusivamente online, sem contato presencial nem área de atendimento, podem não ser elegíveis.', en: 'No. Google sets eligibility rules. Purely online businesses with no in-person contact or service area may not be eligible.' } },
      { q: { pt: 'Preciso de um site para ter o perfil?', en: 'Do I need a website to have the profile?' }, a: { pt: 'Não é obrigatório, mas um site claro, com os mesmos dados do perfil, fortalece a presença do negócio.', en: 'It is not mandatory, but a clear website with the same details as the profile strengthens the business presence.' } },
    ],
    color: '#FFD23F',
    ink: '#1B1B1B',
  },
];

export const serviceById = (id: string) => services.find((s) => s.id === id);

export const serviceSlug = (s: Service, lang: 'pt' | 'en') => s.slug[lang];
export const servicesBase = { pt: 'servicos', en: 'services' } as const;
export const servicePath = (s: Service, lang: 'pt' | 'en') => `/${lang}/${servicesBase[lang]}/${s.slug[lang]}/`;
