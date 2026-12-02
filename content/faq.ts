import type { L } from './i18n';

// Perguntas da página inicial. O texto visível e o JSON-LD FAQPage saem desta mesma lista.
export const homeFaq: { q: L; a: L }[] = [
  {
    q: { pt: 'Você atende clientes de qualquer lugar do Brasil?', en: 'Do you work with clients anywhere in Brazil?' },
    a: {
      pt: 'Sim. O atendimento é remoto e nacional. Sou de Salvador, Bahia, mas conversas, entregas e revisões acontecem por vídeo, mensagens e e-mail.',
      en: 'Yes. Work is remote and national. I am based in Salvador, Bahia, but conversations, deliveries and reviews happen by video, messages and email.',
    },
  },
  {
    q: { pt: 'Quais serviços você oferece?', en: 'Which services do you offer?' },
    a: {
      pt: 'Criação de sites profissionais, landing pages personalizadas, modernização de sites, SEO técnico e local, AEO e GEO para buscas com IA e configuração do Perfil da Empresa no Google. Também desenvolvo aplicações web sob medida.',
      en: 'Professional websites, custom landing pages, website modernization, technical and local SEO, AEO and GEO for AI search, and Google Business Profile setup. I also build custom web applications.',
    },
  },
  {
    q: { pt: 'Você garante primeira posição no Google?', en: 'Do you guarantee a top Google ranking?' },
    a: {
      pt: 'Não. Ninguém pode garantir posição, porque o Google decide a ordem dos resultados. Entrego um site tecnicamente correto, com conteúdo bem estruturado e medição configurada.',
      en: 'No. No one can guarantee a position, because Google decides the order of results. I deliver a technically sound site with well-structured content and measurement set up.',
    },
  },
  {
    q: { pt: 'Como são definidos o prazo e o investimento?', en: 'How are timeline and investment defined?' },
    a: {
      pt: 'Depois de entender o escopo do projeto em uma conversa inicial. Cada projeto tem necessidades diferentes, por isso não publico valores fixos.',
      en: 'After understanding the project scope in an initial conversation. Every project has different needs, so I do not publish fixed prices.',
    },
  },
];
