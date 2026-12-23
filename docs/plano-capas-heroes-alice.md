# Favicon leve e plano de capas/heroes — Alice (#145)

Base: auditoria de assets da Produção (04-producao.md, seção Alice), 23/12/2026.

## 1 · Favicon: proposta de substituição (declarada)

- **Atual:** `assets/favicon.svg` com **237.086 B** — é raster embutido em
  SVG, baixado em toda visita.
- **Proposto:** `../assets/favicon.svg` deste staging — SVG vetorial de
  verdade, **428 B** (−99,8%), quadrado azul-noite `#22344a` arredondado,
  "D" em traço claro e ponto de acento dourado dessaturado, sem marca de
  terceiro. XML validado nesta entrega.
- **Como aplicar:** substituir o arquivo no repo mantendo o caminho
  `assets/favicon.svg` (nenhum HTML muda) ou, se o caminho mudar, usar a
  linha `<link rel="icon">` do trecho do Ruan (`meta-tags-og.md`).
- **Não aplicado ainda:** substituição declarada aqui para a coordenadora
  commitar; o arquivo antigo não foi apagado nem sobrescrito nesta frente.

## 2 · Capas/heroes: o que falta

13/24 cards têm `hero.webp`; **11 caem no fallback** de ícone sobre fundo
escuro saturado — a quebra mais visível da grade. Faltam hero de:

DecodeCraft, DecodeCraftX, DecodeClip, Decode Ani, Decode Texture,
Decode Material, Decode Anything, Decode Loop, Decode Stencil,
Decode Font e Decode Launcher.

(Os três primeiros com o nome como está hoje no catálogo; ver decisão C1
da Maya sobre o espaço.)

## 3 · Como gerar cada capa (na ordem)

1. **Capa flat imediata (destrava a grade):** gerar os 11 no molde do
   Bruno (`padrao-visual.md`, exemplos em `../exemplos-thumbnail/`):
   1280×800, fundo dessaturado, ícone flat novo, nome e função na caixa.
   Depende da amostra de ícones do Téo ser aprovada para usar o ícone
   definitivo; com ícone provisório, a capa nasce provisória também.
2. **Screenshot real (substitui a capa, app a app):** só de app que a
   frente de testes abriu e conferiu funcionando — nada simulado.
   - Abrir o app, janela inteira maximizada, sem barra do sistema,
     sem dado pessoal, sem nome/logo original visível na janela.
   - Capturar, recortar para 16:10 sem esticar (fundo sólido completa
     se faltar), exportar **WebP qualidade ~80, teto 80 KB**, 1280×800.
   - Salvar em `assets/apps/decode-<slug>/hero.webp` (caminho novo,
     sem nome original) e apontar o campo `hero` do
     `data/software.json` + `<img>` do `index.html` com
     `alt="Tela do Decode <Nome>"`, `width`/`height` e `loading="lazy"`.
3. **Recomprimir os 13 heroes atuais** ao teto de 80 KB (hoje 59–177 KB;
   Photo 177 KB e Design 131 KB são os piores) — economia estimada de
   ~400 KB na grade, junto com a renomeação de pastas da Maya (B1).

## 4 · Peso morto (listar, não apagar)

Sem lista aprovada pelo Kaique, nada é removido. Candidatos já medidos:
`icon.webp` não referenciados (14), PNG duplicados em `assets/apps/` (30),
`*craft.png` em `assets/app-icons/` (13), logos "SVG" com raster embutido
de 80–355 KB em `assets/brand/` e o kit `.ico`/`.icns`/PNG 1024 do
Launcher dentro do caminho web (conferir `.vercelignore`).

Status: favicon **feito em staging, substituição proposta**; plano de
capas **feito** (execução das 11 capas depende da amostra de ícones
aprovada e, para screenshot, da GUI conferida app a app).
