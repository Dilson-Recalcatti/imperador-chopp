# Design System — Imperador do Chopp

Sistema leve, sem dependência de biblioteca de UI. Os tokens vivem em `src/styles/global.css` (Tailwind 4 `@theme`) e os componentes são Astro com classes utilitárias.

## Princípios

1. **Escuro e dourado, sem excesso.** Preto profundo como base, dourado só em CTA, destaque e foco.
2. **Tipografia com contraste.** Serifada nos títulos (tom de bar premium), sans no corpo (leitura rápida).
3. **Uma ação por tela.** O CTA principal é sempre “Pedir orçamento”; a calculadora é a ponte.
4. **Prova antes de promessa.** Nada de número, preço ou depoimento inventado.
5. **Acessível por padrão.** Contraste AA, foco visível, teclado e leitor de tela.

## Cores

| Token | Hex | Uso | Contraste com `ink` |
| --- | --- | --- | --- |
| `ink` | `#0b0a08` | Fundo | — |
| `ink-soft` | `#12100c` | Seções alternadas | — |
| `surface` | `#181410` | Cards | — |
| `line` | `#3a3124` | Bordas | — |
| `cream` | `#f7f1e3` | Texto principal | 17.8:1 |
| `cream-dim` | `#d9cfbb` | Texto secundário | 13.4:1 |
| `muted` | `#a89d88` | Apoio e legendas | 7.4:1 |
| `gold` | `#d4a72c` | CTA, ícones | 8.0:1 |
| `gold-soft` | `#e9c46a` | Hover, ênfase | 10.9:1 |
| `amber` | `#f0b24a` | Hover do CTA | 9.4:1 |
| `danger` | `#ff8a7a` | Erro de formulário | 8.7:1 |

Contrastes calculados sobre `#0b0a08`; valide novamente se a paleta mudar.

## Tipografia

| Papel | Fonte | Tamanho | Onde |
| --- | --- | --- | --- |
| Display XL | Georgia / serif | 2.25–3.75rem | H1 do hero |
| Display L | Georgia / serif | 1.875–2.25rem | H2 de seção |
| Display M | Georgia / serif | 1.25–1.5rem | H3 de card |
| Corpo | system-ui | 1rem / 1.7 | Parágrafos |
| Apoio | system-ui | 0.875rem | Labels e cards |
| Micro | system-ui | 0.75rem | Legendas e notas |

Sem fontes externas no Sprint 1. Para usar a fonte da marca, self-host em `public/fonts` com `font-display: swap` e preload do peso principal.

## Espaçamento e forma

- Grade: container `72rem` (`container-x`), gutter 20px mobile / 32px desktop.
- Ritmo vertical: seções `py-16` mobile e `py-20` desktop.
- Espaço entre título e conteúdo: `mt-10`.
- Raio: cards `1.25rem`, botões pill, inputs `0.75rem`.
- Sombra: apenas `shadow-glow` no hero/CTA e sombra do menu mobile.
- Breakpoints: 640, 768, 1024, 1280 (Tailwind) — testados em 320/768/1024/1440/1920.

## Componentes

| Componente | Arquivo | Props principais | Notas |
| --- | --- | --- | --- |
| `BaseLayout` | `layouts/BaseLayout.astro` | `title`, `description`, `path`, `noindex`, `jsonLd`, `showStickyCta` | SEO, OG, JSON-LD, skip link |
| `Header` | `components/Header.astro` | — | Sticky, menu mobile em `details` |
| `Footer` | `components/Footer.astro` | — | Links, CNPJ, aviso 18+ |
| `Hero` | `components/Hero.astro` | `eyebrow`, `title`, `highlight`, `description`, `audience`, CTAs | Arte SVG decorativa |
| `TrustBar` | `components/TrustBar.astro` | — | 4 promessas verificáveis |
| `BenefitGrid` | `components/BenefitGrid.astro` | `benefits`, `eyebrow`, `title`, `description` | Cards numerados |
| `Calculator` | `components/Calculator.astro` | `compact`, `title`, `description` | Ilha interativa, `aria-live` |
| `HowItWorks` | `components/HowItWorks.astro` | — | 3 passos |
| `Faq` | `components/Faq.astro` | `items`, `title`, `description` | `details/summary` acessível |
| `LeadForm` | `components/LeadForm.astro` | `title`, `variant`, `context`, `description` | Validação, honeypot, LGPD |
| `Testimonials` | `components/Testimonials.astro` | `items`, `title` | Não renderiza sem depoimentos reais |
| `CtaBand` | `components/CtaBand.astro` | `title`, `text`, `href`, `label` | Faixa de conversão |
| `StickyMobileCta` | `components/StickyMobileCta.astro` | — | Barra fixa < 1024px |
| `ConsentBanner` | `components/ConsentBanner.astro` | — | Só aparece com analytics configurado |

## Estados

| Estado | Tratamento |
| --- | --- |
| Hover | Botão sobe 1px; ghost ganha borda dourada |
| Focus | Outline 3px `gold-soft` com offset 3px |
| Disabled | Botão de envio desabilitado durante o POST |
| Erro | Texto `danger` + `aria-invalid` + `aria-describedby` |
| Sucesso | Painel com `role="status"`, foco movido para o painel |
| Loading | Label “Enviando...” e status “Enviando seu pedido...” |

## Movimento

- Transições de 160ms em cor, borda e transform.
- Nenhuma animação contínua.
- `prefers-reduced-motion` zera durações.

## Acessibilidade

- Um `h1` por página; hierarquia sem saltos.
- Skip link para `#conteudo`.
- Menu mobile e FAQ funcionam sem JavaScript.
- Calculadora anuncia o resultado em `aria-live="polite"`.
- Formulário tem labels explícitos, erros vinculados e consentimento obrigatório.
- Ícones decorativos com `aria-hidden`; arte do hero é `aria-hidden`.
- Alvo de toque mínimo de 44px nos CTAs.

## Do / Don't

| Faça | Evite |
| --- | --- |
| Dourado em uma ação principal por seção | Vários botões dourados competindo |
| Texto curto e específico | Superlativo sem prova |
| Foto real com `alt` | Imagem de banco genérica |
| Número confirmado pelo cliente | Preço ou prazo “chutado” |
| Depoimento autorizado | Review inventado |
