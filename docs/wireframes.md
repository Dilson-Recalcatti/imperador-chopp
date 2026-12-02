# Wireframes — Sprint 1

Baixa fidelidade em ASCII para alinhar estrutura; alta fidelidade é o próprio site implementado (Astro + Tailwind), com screenshots em `docs/screenshots/`.

## Fluxo de conversão

```
Anúncio / busca / indicação
        │
        ▼
LP da persona  ──►  Calculadora (volume)  ──►  Formulário  ──►  WhatsApp/CRM
        │                    │
        └── FAQ / prova ─────┘
```

- **Entrada:** home (tráfego amplo) ou LP de persona (campanha segmentada).
- **Microconversão:** calcular volume.
- **Conversão:** formulário com fallback para WhatsApp.
- **Saída secundária:** WhatsApp direto no header e na barra fixa mobile.

## 1. Principal (`/`) — baixa fidelidade

```
┌──────────────────────────────────────────────────────────┐
│ LOGO      Início Noivas Corporate Bares Univ. Distrib.   │
│                                      [Pedir orçamento]   │
├──────────────────────────────────────────────────────────┤
│ CHOPP PARA EVENTOS...            ┌─────────────────────┐ │
│ O chopp certo                    │  arte de barril     │ │
│ para o seu evento                │  + 2 selos          │ │
│ texto curto                      └─────────────────────┘ │
│ [Calcular] [Pedir orçamento]                             │
├──────────────────────────────────────────────────────────┤
│ ✓ entrega  ✓ volume  ✓ atendimento  ✓ CNPJ               │
├──────────────────────────────────────────────────────────┤
│ CADA EVENTO TEM UM JEITO DE SERVIR                       │
│ ┌────────┐ ┌────────┐ ┌────────┐                         │
│ │ Noivas │ │Corporate│ │ Bares  │                         │
│ └────────┘ └────────┘ └────────┘                         │
│ ┌────────┐ ┌──────────────┐                              │
│ │ Univ.  │ │ Distribuidores│                             │
│ └────────┘ └──────────────┘                              │
├──────────────────────────────────────────────────────────┤
│ CALCULADORA           │ convidados / horas / % / ritmo   │
│ texto + 3 bullets     │ resultado em litros + barris     │
│                       │ [Pedir esse volume]              │
├──────────────────────────────────────────────────────────┤
│ COMO FUNCIONA — 1 ─ 2 ─ 3                                │
├──────────────────────────────────────────────────────────┤
│ O BÁSICO BEM FEITO — 3 cards                             │
├──────────────────────────────────────────────────────────┤
│ FAQ — 6 perguntas em acordeão                            │
├──────────────────────────────────────────────────────────┤
│ FORMULÁRIO            │ nome, whatsapp, cidade, data,    │
│ 3 passos + LGPD       │ convidados, mensagem, consent.   │
│                       │ [Enviar pedido]                  │
├──────────────────────────────────────────────────────────┤
│ FOOTER — personas, contato, legal, 18+                   │
└──────────────────────────────────────────────────────────┘
```

## 2. Template de persona (`/noivas`, `/corporate`, `/bares`, `/universitarios`)

```
┌──────────────────────────────────────────────────────────┐
│ Header (igual em todas as páginas)                       │
├──────────────────────────────────────────────────────────┤
│ EYEBROW DA PERSONA                                       │
│ Título + destaque dourado                                │
│ Descrição + para quem é                                  │
│ [Calcular volume] [Pedir orçamento]                      │
│                                          arte decorativa │
├──────────────────────────────────────────────────────────┤
│ Trust bar (4 itens)                                      │
├──────────────────────────────────────────────────────────┤
│ FEITO PARA <PERSONA> — 3 benefícios específicos          │
├──────────────────────────────────────────────────────────┤
│ Calculadora (mesma ilha, copy contextual)                │
├──────────────────────────────────────────────────────────┤
│ Como funciona — 3 passos                                 │
├──────────────────────────────────────────────────────────┤
│ FAQ — 3 dúvidas da persona                               │
├──────────────────────────────────────────────────────────┤
│ Formulário — variante evento ou B2B                      │
├──────────────────────────────────────────────────────────┤
│ Footer                                                   │
└──────────────────────────────────────────────────────────┘
```

Diferenças por persona ficam em `src/data/personas.ts`: eyebrow, título, benefícios, FAQ, mensagem de WhatsApp e variante do formulário.

## 3. Distribuidores (`/distribuidores`) — variante B2B

```
┌──────────────────────────────────────────────────────────┐
│ EYEBROW: PROGRAMA DE DISTRIBUIDORES                      │
│ Leve a Imperador para a sua região                       │
│ [Calcular volume] [Pedir orçamento]                      │
├──────────────────────────────────────────────────────────┤
│ 3 benefícios: território, treinamento, logística         │
├──────────────────────────────────────────────────────────┤
│ Calculadora (referência de volume)                       │
├──────────────────────────────────────────────────────────┤
│ FAQ: estrutura, exclusividade, como começar              │
├──────────────────────────────────────────────────────────┤
│ FORMULÁRIO B2B                                           │
│ nome, whatsapp, e-mail, cidade/CEP, EMPRESA, mensagem    │
│ consentimento LGPD                                       │
│ [Enviar dados da parceria]                               │
└──────────────────────────────────────────────────────────┘
```

## 4. Alta fidelidade

O layout implementado segue os wireframes acima, com:

- Hero escuro com brilho dourado e arte SVG de barril (sem imagem pesada).
- Cards com borda `line` e gradiente sutil por persona (rosa, azul, verde, violeta, laranja).
- Calculadora em card com resultado destacado e CTA que pré-preenche o formulário.
- Formulário em duas colunas no desktop, coluna única no mobile, com erros inline.
- Barra fixa de ações no mobile (`Calcular` + `Pedir orçamento`).

Screenshots: `docs/screenshots/home-1440.png`, `home-390.png`, `noivas-1440.png`, `distribuidores-1440.png`.

## 5. Responsividade

| Viewport | Comportamento |
| --- | --- |
| 320px | Header com menu em `details`; CTA no header oculto; barra fixa ativa; cards em 1 coluna |
| 768px | Cards em 2 colunas; formulário em 2 colunas; barra fixa ativa |
| 1024px | Navegação desktop; barra fixa some; hero em 2 colunas |
| 1440px | Container 72rem centralizado; respiro maior |
| 1920px | Mesmo layout, fundo escuro preenche as laterais |

## 6. Conteúdo pendente de aprovação

- Fotos reais (casamento, corporate, bar, festa).
- Números de prova (eventos atendidos, litros servidos) — só com fonte.
- Depoimentos com autorização.
- Preços, volume mínimo, prazo de entrega e condições de chopeira.
- Região atendida e política de frete.
