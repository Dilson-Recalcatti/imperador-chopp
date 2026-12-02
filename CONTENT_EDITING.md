# Guia de edição de conteúdo

Tudo que muda com frequência está centralizado. Evite editar componentes para trocar texto.

## Onde fica cada coisa

| O que | Arquivo |
| --- | --- |
| Nome, CNPJ, WhatsApp, e-mail, IDs de analytics | `src/data/site.ts` + `.env` |
| Copy, FAQ e SEO das 5 personas | `src/data/personas.ts` |
| Copy da página principal e FAQ geral | `src/pages/index.astro` |
| Itens da barra de confiança | `src/data/site.ts` (`trustItems`) |
| Menu | `src/data/site.ts` (`nav`) |
| Cores, fontes, espaçamentos | `src/styles/global.css` (`@theme`) |
| Formulário (campos e textos) | `src/components/LeadForm.astro` |
| Regras de validação e envio | `src/scripts/forms.ts` |
| Cálculo de volume | `src/scripts/calculator.ts` |
| Headers de segurança e cache | `netlify.toml` |

## Textos

1. **Personas:** edite `title`, `highlight`, `description`, `benefits` e `faq` em `src/data/personas.ts`. `metaTitle` e `metaDescription` controlam SEO.
2. **Principal:** o hero e as seções ficam em `src/pages/index.astro`.
3. **Títulos de seção:** `SectionHeading` recebe `eyebrow`, `title` e `description` via props.
4. **Tom de voz:** direto, específico, sem superlativos não comprovados (“o melhor”, “número 1”). Números de preço, prazo e volume mínimo só entram depois de confirmados pelo cliente.

## Tokens de marca

Edite `src/styles/global.css`:

| Token | Valor | Uso |
| --- | --- | --- |
| `--color-ink` | `#0b0a08` | Fundo principal |
| `--color-surface` | `#181410` | Cards |
| `--color-cream` | `#f7f1e3` | Texto principal |
| `--color-cream-dim` | `#d9cfbb` | Texto secundário |
| `--color-muted` | `#a89d88` | Texto de apoio |
| `--color-gold` | `#d4a72c` | CTA e destaques |
| `--color-gold-soft` | `#e9c46a` | Hover e ênfase |
| `--color-line` | `#3a3124` | Bordas |
| `--font-display` | Georgia / serif | Títulos |
| `--font-sans` | system-ui | Corpo |

Se a marca tiver manual de identidade, substitua os valores e rode o contraste antes de publicar (mínimo 4.5:1 para texto normal).

## Imagens

O Sprint 1 não usa fotos para garantir performance. Para adicionar:

1. Coloque os arquivos em `src/assets/` (não em `public/`) para otimização automática.
2. Use `<Image src={...} alt="..." width={...} height={...} format="webp" />` de `astro:assets`.
3. Tamanhos recomendados: hero 1600×900, cards 800×600, OG 1200×630.
4. Sempre preencha `alt` descritivo; imagem decorativa vai com `alt=""`.
5. Atualize o CSP em `netlify.toml` apenas se usar domínio externo de imagens.

## CTAs e WhatsApp

- O CTA principal é “Pedir orçamento” e aponta para `#orcamento` (ou `/#orcamento` fora da home).
- A calculadora monta a mensagem com convidados, horas e litros.
- Sem `PUBLIC_WHATSAPP_NUMBER`, os CTAs caem no formulário — não há link quebrado.
- Para trocar a mensagem padrão, edite `quoteLink()` em `src/data/site.ts` e `buildWhatsAppMessage()` em `src/scripts/forms.ts`.

## Formulário e CRM

- Endpoint: `PUBLIC_FORMS_ENDPOINT` (POST JSON).
- O payload está documentado no `README.md`.
- O honeypot `website` descarta bots sem chamar o endpoint.
- Se o CRM exigir campos diferentes, ajuste `LeadForm.astro` e o objeto enviado em `forms.ts`; mantenha a validação de `whatsapp`, `data_evento` e `consent`.
- Consentimento LGPD é obrigatório e não deve ser pré-marcado.

## Analytics e pixels

1. Preencha `PUBLIC_GA4_ID`, `PUBLIC_GTM_ID` e/ou `PUBLIC_META_PIXEL_ID`.
2. Os scripts só carregam após “Aceitar” no banner.
3. O evento `lead_form_submit` é enviado ao `dataLayer` com `{ form: "<origem>" }`. Configure a conversão no GTM/GA4.
4. Para adicionar outro pixel, edite `ConsentBanner.astro` e inclua o domínio no CSP.

## Depoimentos

`src/components/Testimonials.astro` só renderiza com uma lista de itens. Regras:

- Só use depoimento real, com nome e contexto autorizados por escrito.
- Nunca invente avaliações, notas ou números de clientes.
- Enquanto não houver depoimentos, a seção fica ausente de propósito.

## SEO por página

Cada página define `title`, `description`, canonical e JSON-LD no `BaseLayout`. Ao criar uma nova LP:

1. Adicione a rota em `src/pages/`.
2. Defina `metaTitle` e `metaDescription` únicos.
3. Inclua a página no menu (`nav`) se fizer sentido.
4. Rode `npm run build` e confirme o `sitemap-index.xml`.

## Checklist antes de publicar

- [ ] WhatsApp, telefone e e-mail reais configurados.
- [ ] Endpoint de formulário testado com lead real e CORS liberado.
- [ ] GA4/GTM/Pixel com IDs de produção e conversão configurada.
- [ ] Copy revisada pelo cliente (preços, prazos, condições).
- [ ] Fotos reais otimizadas e com `alt`.
- [ ] Depoimentos com autorização.
- [ ] Política de privacidade revisada pelo jurídico.
- [ ] OG image 1200×630 publicada.- [ ] Lighthouse ≥90/95/90/90 e axe sem violações.
- [ ] Teste de formulário em celular real.
- [ ] Domínio e HTTPS conferidos na Netlify.
