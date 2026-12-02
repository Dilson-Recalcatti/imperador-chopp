# Relatório de QA — Sprint 1

**Data:** 02/12/2026
**Ambiente local:** Windows 11, Node 22.22.1, Astro 5.18.2, Tailwind 4.3.5, TypeScript 5.9.3, Playwright 1.65.2, Chromium 159.
**Escopo:** 6 landing pages + política de privacidade + 404.

## Resumo

| Verificação | Resultado |
| --- | --- |
| ESLint | 0 erros |
| Type-check (`astro check`) | 0 erros, 0 warnings |
| Build | 8 páginas geradas em `dist/` |
| Playwright | **79 passed**, 31 skipped intencionais, 0 failed |
| axe-core (WCAG 2.1 A/AA) | 0 violações em 7 rotas |
| Lighthouse (3 URLs × 3 runs) | 100 performance / 100 acessibilidade / 100 boas práticas / 100 SEO |
| LCP (pior run) | 480 ms |
| CLS (pior run) | 0 |
| TBT (pior run) | 0 ms |
| JS no cliente | ~7 KB no total (calculadora 1,5 KB + formulário 4,6 KB + 0,1 KB) |

## Lighthouse por URL

| URL | Performance | Acessibilidade | Boas práticas | SEO |
| --- | --- | --- | --- | --- |
| `/` | 100 | 100 | 100 | 100 |
| `/noivas` | 100 | 100 | 100 | 100 |
| `/distribuidores` | 100 | 100 | 100 | 100 |

Preset desktop, servidor estático local (`lhci autorun`, 3 execuções por URL, mediana). Os gates do CI exigem ≥90/95/90/90.

## Playwright

Viewports testados: **320×640, 768×1024, 1024×768, 1440×900, 1920×1080**.

- **Responsividade:** todas as 7 rotas sem overflow horizontal, `h1` visível e footer presente.
- **Menu mobile:** abre e expõe os links abaixo de 1024px.
- **CTA fixo:** visível abaixo de 1024px, oculto no desktop.
- **Calculadora:** volume e barris recalculam ao mudar convidados/horas.
- **Formulário:** bloqueia envio vazio, marca `aria-invalid`, envia JSON ao endpoint, trata erro 500 e mantém botão reabilitado.
- **Honeypot:** preenchido, o envio é descartado sem chamar o endpoint.
- **Pré-preenchimento:** CTA da calculadora leva o número de convidados ao formulário.

Os 31 skips são esperados: o teste de menu mobile não roda nos 4 viewports de desktop e a auditoria axe roda uma vez por rota (projeto 1440).

## Acessibilidade (axe-core)

Rotas auditadas: `/`, `/noivas`, `/corporate`, `/bares`, `/universitarios`, `/distribuidores`, `/privacidade`.

- 0 violações com tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`.
- Verificações manuais: skip link, foco visível, contraste dos tokens, navegação por teclado no menu e FAQ, `aria-live` na calculadora e no status do formulário, labels e erros vinculados.

## Segurança e LGPD

- Headers em `netlify.toml`: CSP, HSTS (2 anos, preload), `X-Frame-Options: DENY`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`.
- Nenhum segredo no repositório; `.env` ignorado.
- Analytics condicionado a consentimento; recusa registrada e reversível.
- Formulário exige consentimento LGPD, usa honeypot e não confia na validação do cliente (o endpoint deve validar).
- Política de privacidade é modelo e precisa de revisão jurídica.

## Riscos e pendências

1. **Preview Netlify não publicado:** faltam `NETLIFY_AUTH_TOKEN` e `NETLIFY_SITE_ID`. Os workflows estão prontos e ficam verdes com aviso até a configuração.
2. **CI executado no PR #1:** os três jobs passaram (qualidade 42s, Playwright 2m26s, Lighthouse 2m15s). O artifact do Lighthouse foi corrigido para incluir pasta oculta e é revalidado no run seguinte.
3. **Somente Chromium:** Firefox e WebKit não foram testados neste sprint.
4. **Endpoint de formulário mockado:** o POST real depende do CRM/endpoint do cliente.
5. **CSP com `'unsafe-inline'`:** necessário para os scripts de analytics injetados; endurecer com nonce/hash na próxima etapa.
6. **Conteúdo pendente:** WhatsApp, telefone, e-mail, região, preços, prazos, fotos e depoimentos.
7. **Lighthouse mobile:** o config usa preset desktop; rodar também o preset mobile antes de campanhas pagas.

## Critérios de aceite do briefing

| Critério | Status |
| --- | --- |
| Repo inicializado | Entregue: `Dilson-Recalcatti/imperador-chopp` (privado) |
| CI: lint, type-check, Lighthouse, axe, Playwright, preview | CI verde no PR #1; preview aguarda secrets da Netlify |
| 5 LPs de persona + B2B | Entregue (6 rotas) |
| Wireframes baixa/alta fidelidade | `docs/wireframes.md` + site implementado |
| Design system | `docs/design-system.md` + tokens/componentes |
| README | Entregue |
| `.env.example` | Entregue |
| Headers de segurança | Entregue |
| LGPD | Banner + política modelo |
