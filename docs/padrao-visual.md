# Padrão visual — Decode Open Source Hub

Documento de Produção (Bruno #146, com o sistema de ícones do Téo #142), 23/12/2026.
Vale para ícones, capas/thumbnails de card, banner/OG e favicon da vitrine.
Regra da casa: visual natural/flat, fundo sólido dessaturado, tipografia limpa,
sem neon, sem gradiente, sem glass, nada torto, texto dentro da caixa.
Identidade Decode na vitrine: nenhum ícone, logo, cor ou nome de terceiro.

## Paleta (azul-noite Decode dessaturado)

| Uso | Cor |
|---|---|
| Fundo principal / Launcher / favicon | `#22344a` (azul-noite) |
| Fundo de categoria (ícone/capa) | `#2e4055` |
| Borda/divisor sobre azul-noite | `#40566e` |
| Traço secundário / forma de apoio | `#7d9bb3` |
| Texto secundário sobre azul-noite | `#a8bfd0` / `#c3d0dc` |
| Texto principal / forma clara | `#eef1f3` / `#e8edf1` |
| Acento único (detalhe, nunca fundo) | `#c9a86a` (dourado dessaturado) |

- Uma cor de fundo por peça, sólida. Acento aparece uma vez por peça, pequeno.
- Categorias variam só dentro dessa família azul-acinzentada (claro/escuro),
  nunca 24 cores saturadas diferentes.
- Proibido: cor neon/viva, gradiente, blur/glass, sombra com glow, selo
  multicolorido, letra placeholder sobre cor saturada.

## Ícones de app (Téo)

- SVG vetorial de verdade (paths, sem raster embutido), `viewBox="0 0 128 128"`,
  fundo arredondado `rx="28"`, margem interna mínima de 26 unidades.
- Glifo simples que comunica a função do app (não letra inicial, não "?"):
  traço de 7 unidades com pontas arredondadas ou forma cheia, no máximo
  3 formas, legível a 32×32 px (tamanho do mosaico).
- Sem texto dentro do ícone. `role="img"` + `aria-label` com o nome do app.
- Peso-alvo: < 2 KB por SVG (amostras atuais: 573–722 B).
- Exportações derivadas do mesmo SVG, geradas por script (nunca redesenhar
  por tamanho): PNG 256/512/1024 + `.ico` + `.icns` por app.
- Amostra antes de lote: 3 ícones aprovados pelo Kaique antes de produzir
  os 24. Amostras em `amostras-icones/` (decode-ani, decode-photo,
  decode-launcher) — **propostas, ainda não aplicadas**.

## Thumbnail / capa de card (Bruno)

- Proporção única **16:10**, exportação **1280×800**, mesma caixa para os 24.
- Conteúdo, nesta ordem de preferência:
  1. **Screenshot real** do app aberto e conferido funcionando (janela
     inteira, sem barra do sistema, sem dado pessoal, sem identidade
     original visível na janela);
  2. Enquanto não há screenshot conferido: **capa flat do molde** — fundo
     sólido dessaturado da categoria + ícone flat do app + nome em
     tipografia limpa + função em uma linha. Exemplos em
     `exemplos-thumbnail/` (decode-ani-capa.svg, decode-launcher-capa.svg).
- Nunca: fallback de ícone sobre fundo escuro saturado, imagem esticada ou
  cortada torta, screenshot simulado/mockup de app que não abriu.
- Se a screenshot não preencher a caixa, fundo sólido dessaturado completa;
  imagem inteira e centralizada.
- Nome longo reduz a fonte até caber com margem (ex.: "Decode Launcher"
  a 64 px no molde, contra 92 px de "Decode Ani") — texto nunca encosta
  na borda nem vaza da caixa.
- Formato final no repo: WebP qualidade ~80, teto **80 KB** por thumbnail,
  caminho `assets/apps/decode-<slug>/hero.webp`.
- HTML: `alt="Tela do Decode <Nome>"`, `width`/`height` declarados,
  `loading="lazy"` fora da primeira dobra.

## Banner / OG e favicon

- OG/social preview: 1200×630, arte em `assets/og-banner.svg`; para as
  redes, exportar PNG 1200×630 a partir do SVG (a maioria não aceita SVG
  em `og:image`). Meta tags em `docs/meta-tags-og.md`.
- Favicon: SVG vetorial leve em `assets/favicon.svg` (428 B), substituindo
  o atual de 237 KB (raster embutido) — substituição proposta, declarada
  no relatório de Produção.

## Checklist antes de publicar qualquer peça

- [ ] Fundo sólido dessaturado, sem gradiente/neon/glass/glow
- [ ] Nenhuma marca, nome ou cor de terceiro
- [ ] Texto dentro da caixa, alinhado, sem corte
- [ ] Legível no tamanho real de exibição (ícone 32 px, card, prévia social)
- [ ] Peso dentro do teto (ícone < 2 KB, thumbnail ≤ 80 KB, favicon < 2 KB)
- [ ] Amostra aprovada pelo Kaique antes de aplicar em lote
