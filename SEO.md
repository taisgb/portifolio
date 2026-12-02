# SEO, medição e checklists

## Posicionamento
- Atendimento **nacional**. As páginas principais e de serviços falam com quem contrata de qualquer lugar do Brasil.
- **Salvador** entra como complemento (cidade-base no schema, no texto "sobre", no rodapé e no Perfil da Empresa), sem limitar o site à cidade.
- A identidade de desenvolvedora de software continua na home, nos cases e na seção "Entre produto e código".

## Onde editar
| O quê | Arquivo |
| --- | --- |
| Serviços (texto, FAQ, metadados, URL por idioma) | `content/services.ts` |
| Perguntas frequentes da home | `content/faq.ts` |
| Metadados e texto dos cases | `content/projects.ts` |
| Título/descrição da home, textos fixos | `content/i18n.ts` |
| JSON-LD, canonical, hreflang, Open Graph, sitemap | `content/seo.ts` |
| Links sociais, Perfil da Empresa, imagem de compartilhamento | `content/site.ts` |

Ao adicionar um serviço ou case, o sitemap, o hreflang, o JSON-LD e as páginas são gerados automaticamente.

## Variáveis de build (opcionais)
Defina no painel da hospedagem ou em `.env.local`:

| Variável | Para quê |
| --- | --- |
| `NEXT_PUBLIC_GA_ID` | ID do GA4 (`G-XXXXXXXXXX`). Vazio = analytics desligado |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Conteúdo da meta `google-site-verification` do Search Console |

O GA4 sobe com Consent Mode negado (sem cookies). Antes de usar cookies de medição, adicione um aviso de consentimento (LGPD) que chame `gtag('consent', 'update', { analytics_storage: 'granted' })`.

## Eventos de conversão
Elementos com `data-track` enviam eventos ao `dataLayer` e ao GA4:
- `generate_lead` com `method` = `whatsapp`, `email` ou `phone`.
- `select_content` com `content_type` = `cta-servicos` ou `servico-<id>`.

No GA4, marque `generate_lead` como evento-chave (conversão).

## Scripts
```bash
npm run build        # gera out/
npm run check:seo    # valida o build: metadados, canonical, hreflang, JSON-LD, imagens, links, sitemap
npm run og           # regenera public/og-default.png
```

## Checklist depois do deploy
1. Search Console: adicionar a propriedade, verificar (meta ou DNS) e enviar `https://www.taisgb.com.br/sitemap.xml`.
2. Inspeção de URL na home PT, home EN e uma página de serviço; pedir indexação.
3. Teste de resultados avançados e validador de schema.org nas páginas com JSON-LD.
4. PageSpeed Insights (celular) na home e em um serviço.
5. Conferir o GA4 em tempo real: clicar em WhatsApp/e-mail/telefone e ver `generate_lead`.
6. Vincular Search Console e GA4.

## Perfil da Empresa no Google (fora do código)
1. Conferir elegibilidade nas diretrizes do Google: o negócio precisa ter contato presencial com clientes ou atender uma área definida. Negócio só online pode não ser elegível.
2. Usar o mesmo nome, telefone e site que aparecem no site. Não usar endereço que não seja real.
3. Verificar o perfil pelo método oferecido pelo Google (feito por você).
4. Depois de verificado, colocar o link público em `googleBusinessProfile` (`content/site.ts`) para entrar no JSON-LD.
5. Usar o link do site com UTM (`?utm_source=google&utm_medium=organic&utm_campaign=perfil-empresa`) para medir visitas.

## Pendências de conteúdo (precisam de dados reais seus)
- Desafio e resultado dos cases (campos `challenge` e `result` em `content/projects.ts`, ficam ocultos enquanto vazios).
- Depoimentos, números e clientes: só publicar se forem verdadeiros e autorizados.
- Links do LinkedIn e GitHub (`content/site.ts`) para fortalecer o `sameAs`.
- Páginas por nicho (ex.: sites para clínicas, para engenharia): só criar quando houver conteúdo próprio e demonstrações claramente identificadas como demonstração.
