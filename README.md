# Imperador do Chopp — Landing Pages

Seis landing pages de alta conversão para o Imperador do Chopp, construídas com Astro + Tailwind CSS 4 e publicadas na Netlify.

| Página | Rota | Objetivo |
| --- | --- | --- |
| Principal | `/` | Conversão geral e distribuição para as personas |
| Noivas | `/noivas` | Orçamento para casamentos |
| Corporate | `/corporate` | Eventos corporativos e confraternizações |
| Bares | `/bares` | Parceria de fornecimento recorrente |
| Universitários | `/universitarios` | Festas de atléticas e centros acadêmicos |
| Distribuidores | `/distribuidores` | Captação B2B de distribuidores |
| Privacidade | `/privacidade` | Política LGPD (modelo para revisão jurídica) |

## Stack

- **Astro 5** com saída estática (zero JS por padrão; ilhas de calculadora e formulário).
- **Tailwind CSS 4** com tokens de marca em `src/styles/global.css`.
- **TypeScript** estrito.
- **Playwright** para responsividade (320/768/1024/1440/1920), formulários e axe-core AA.
- **Lighthouse CI** com gates de performance, acessibilidade, boas práticas e SEO.
- **Netlify** para preview por PR e produção.

## Requisitos

- Node.js 20.11+ (recomendado 22, ver `.nvmrc`)
- npm 10+
- Git

## Rodar localmente

```bash
npm ci
cp .env.example .env   # no Windows: Copy-Item .env.example .env
npm run dev            # http://localhost:4321
```

Sem `.env`, o site funciona: os CTAs de WhatsApp caem no formulário e o formulário usa o fallback de WhatsApp apenas quando `PUBLIC_WHATSAPP_NUMBER` está preenchido.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera o site estático em `dist/` |
| `npm run preview` | Serve o build em `http://localhost:4321` |
| `npm run check` | Type-check de `.astro` e `.ts` |
| `npm run lint` | ESLint (TS + Astro) |
| `npm test` | Playwright (requer `npm run build` antes) |
| `npm run test:a11y` | Somente auditoria axe-core |
| `npm run lhci` | Lighthouse CI contra `dist/` |
| `npm run assets:og` | Regenera `public/og.png` (1200×630) |
| `npm run assets:screenshots` | Regenera screenshots em `docs/screenshots/` (precisa do preview rodando) |

## Estrutura

```
src/
  components/      Header, Footer, Hero, Calculator, LeadForm, FAQ, etc.
  data/
    site.ts        Configuração central (WhatsApp, CNPJ, analytics, endpoint)
    personas.ts    Copy e FAQ de cada persona
  layouts/
    BaseLayout.astro   SEO, OG, JSON-LD, consentimento
    PersonaPage.astro  Template das 5 LPs de persona
  pages/           Rotas (index, noivas, corporate, bares, universitarios, distribuidores, privacidade, 404)
  scripts/         calculator.ts e forms.ts (bundled pelo Astro)
  styles/          global.css com tokens Tailwind 4
docs/              design system, wireframes e relatório de QA
tests/             Playwright: responsividade, formulários, axe
```

## Variáveis de ambiente

Copie `.env.example` para `.env`. Variáveis `PUBLIC_*` são embutidas no build.

| Variável | Obrigatória | Uso |
| --- | --- | --- |
| `PUBLIC_SITE_URL` | recomendada | Canonical, sitemap, OG |
| `PUBLIC_WHATSAPP_NUMBER` | recomendada | Número com DDI+DDD, só dígitos. Vazio = CTA vai ao formulário |
| `PUBLIC_PHONE_DISPLAY` | não | Telefone exibido no rodapé |
| `PUBLIC_CONTACT_EMAIL` | não | E-mail exibido no rodapé |
| `PUBLIC_FORMS_ENDPOINT` | não | POST JSON dos leads. Vazio = fallback WhatsApp |
| `PUBLIC_GA4_ID` | não | GA4, carregado só após consentimento |
| `PUBLIC_GTM_ID` | não | GTM, carregado só após consentimento |
| `PUBLIC_META_PIXEL_ID` | não | Meta Pixel, carregado só após consentimento |

Nunca commite `.env` nem tokens de CRM. O repositório ignora `.env*`, exceto `.env.example`.

## Formulários

O componente `LeadForm` valida no cliente e envia `POST application/json` para `PUBLIC_FORMS_ENDPOINT`:

```json
{
  "nome": "Maria",
  "whatsapp": "(11) 99999-9999",
  "email": "",
  "cidade": "São Paulo — 01000-000",
  "data_evento": "2027-06-12",
  "convidados": "120",
  "mensagem": "",
  "consent": "on",
  "origem": "noivas",
  "variante": "evento",
  "utm": "utm_source=google&utm_campaign=casamento"
}
```

Regras do endpoint:

- Responder `2xx` em sucesso; qualquer outro status cai no estado de erro com link de WhatsApp.
- Habilitar CORS para o domínio do site.
- Validar e sanitizar no servidor (o cliente não é confiável).
- Proteção: honeypot `website` (bots preenchem e o envio é descartado) + validação de campos. CSRF não se aplica a endpoint stateless com CORS restrito; se o endpoint usar cookies, inclua token CSRF.

Sem endpoint configurado, o formulário monta um resumo e abre o WhatsApp em nova aba, sem perder o lead.

## Deploy (Netlify)

1. Crie o site na Netlify e conecte o repositório **ou** use os workflows incluídos.
2. Configure os secrets do GitHub: `NETLIFY_AUTH_TOKEN` e `NETLIFY_SITE_ID`.
3. Configure as variáveis `PUBLIC_*` no painel da Netlify (Site configuration → Environment variables).
4. O `netlify.toml` já define build, publish, cache e headers de segurança (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy).

Sem os secrets, os workflows de deploy ficam verdes com um aviso (`::notice::`), e o preview não é publicado. O CI de qualidade continua obrigatório.

> **CSP:** ao configurar `PUBLIC_FORMS_ENDPOINT` em outro domínio, adicione o domínio em `connect-src` no `netlify.toml`. Para endurecer, troque `'unsafe-inline'` por nonces/hashes (hoje necessário para os scripts de analytics injetados após consentimento).

## CI/CD

`.github/workflows/ci.yml` roda em PR e push na `main`:

- **quality:** `npm ci` → lint → `astro check` → build.
- **e2e:** Playwright com Chromium nos 5 viewports + formulários + axe-core (WCAG 2.1 AA).
- **lighthouse:** 3 execuções por URL, mediana, gates ≥90 performance, ≥95 acessibilidade, ≥90 boas práticas, ≥90 SEO.

Proteja a `main` exigindo os três jobs verdes antes do merge. `deploy-preview.yml` publica preview e comenta no PR; `deploy-production.yml` publica em produção no merge.

## Acessibilidade e performance

- HTML semântico, skip link, foco visível, `aria-live` na calculadora e no formulário.
- Contraste AA nos tokens; navegação por teclado no menu (`details/summary`) e FAQ.
- `prefers-reduced-motion` respeitado.
- Sem fontes externas, sem imagens pesadas e JS mínimo (~7 KB no total).
- OG image em `public/og.png` (1200×630), regenerável com `npm run assets:og`.

## LGPD

- Banner de consentimento só aparece se houver ID de analytics configurado.
- GA4/GTM/Meta Pixel são injetados **após** o aceite; a recusa é registrada em `localStorage`.
- Link “Preferências de cookies” no rodapé reabre o banner.
- Política em `/privacidade` é um modelo e precisa de revisão jurídica.

## O que ainda depende do cliente

- Número de WhatsApp, telefone, e-mail e região atendida.
- Fotos reais de eventos, barris e equipe.
- Depoimentos reais com autorização (o componente existe e não renderiza sem itens).
- Preços, volumes mínimos, prazos e condições de chopeira/comodato.
- Endpoint de formulário/CRM e IDs de analytics.
- OG image (1200×630) para compartilhamento.

## Fluxo de contribuição

```bash
git switch -c feat/lp-imperador-chopp-2026-12-02
# implemente
npm run lint && npm run check && npm run build && npm test
git add -A && git commit -m "feat: landing pages imperador do chopp"
git push -u origin feat/lp-imperador-chopp-2026-12-02
```

Abra o PR contra `main` com o título `[LP] Imperador do Chopp | 6 LPs | 2026-12-02`. Merge somente com CI verde.

## Troubleshooting

- **`npm test` falha com “executable doesn't exist”**: rode `npx playwright install chromium`.
- **Playwright não sobe**: confirme que `npm run build` gerou `dist/` e que a porta 4321 está livre.
- **Lighthouse baixo em CI**: rode `npm run lhci` local; diferenças de CPU em runner são a causa mais comum. O config usa 3 execuções e mediana.
- **Formulário não envia**: confira `PUBLIC_FORMS_ENDPOINT`, CORS e o domínio em `connect-src`.
