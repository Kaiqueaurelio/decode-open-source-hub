# Correções de nomes — Maya (#143)

Base: auditoria de nomes da Produção (04-producao.md, seção Maya), 23/12/2026.
Regra desta entrega: **correção de texto seguro vai pronta abaixo** (antes →
depois, para a coordenadora aplicar no commit); **renomear pasta/arquivo é
proposto, não executado** — renomear sem atualizar JSON+HTML+README juntos
quebra a vitrine, e a janela do repo é da coordenadora.

Estado: 21/24 nomes consistentes (slug `decode-<palavra>` ↔ "Decode <Palavra>").
As inconsistências são as 7 abaixo.

## A · Correções de texto prontas (seguras, aplicar como estão)

### A1. Rótulos de link do README com nome original (7)

Na coluna Código-fonte, a URL já é `Kaiqueaurelio/decode-*`; só o rótulo
expõe o nome antigo. Trocar o texto do link:

| Antes | Depois |
|---|---|
| `[anicraft]` | `[decode-ani]` |
| `[texturecraft]` | `[decode-texture]` |
| `[materialcraft]` | `[decode-material]` |
| `[craft-anything]` | `[decode-anything]` |
| `[loopcraft]` | `[decode-loop]` |
| `[stencilcraft]` | `[decode-stencil]` |
| `[fontcraft]` | `[decode-font]` |

### A2. Título único da vitrine (3 nomes para a mesma página)

Hoje: `<title>`/hero "Decode Apps — Vinte e três apps. Uma suíte.", header
"DECODE / DECODE APP SUITE", `og:title` "Decode Launcher — Open Source App
Suite" (inglês, nomeando o Launcher). Fixar:

- Site (title, hero, header, og): **Decode Apps** — "Vinte e três apps. Uma suíte."
- Repositório: **Decode Open Source Hub**
- **Decode Launcher**: só o instalador, nunca o nome da vitrine
- `og:title`/`twitter:title` corrigidos já vão no trecho do Ruan
  (`meta-tags-og.md`); header troca "DECODE APP SUITE" por "DECODE APPS".

### A3. Tags do catálogo (`data/software.json`)

Padronizar `tags = [nome, slug, categoria]` nos 24. Correções pontuais:

- DecodeClip: remover a tag `rust` (é o app Docker/AGPL-3.0 da linha;
  a descrição não fala em Rust).
- Decode Launcher: trocar a tag `launcher` por `decode-launcher`
  (manter `launcher` como categoria, se for o campo de categoria).

## B · Renomeações propostas (NÃO executar sem janela coordenada)

### B1. Pastas de hero com nome original → `decode-*`

Renomear a pasta **e** atualizar `hero` no `data/software.json` e o
`<img>` no `index.html` na mesma passada:

`assets/apps/photocraft/` → `assets/apps/decode-photo/`, e o mesmo padrão
para vectorcraft→decode-vector, filmcraft→decode-film,
lightcraft→decode-light, pdfcraft→decode-pdf, effectcraft→decode-effect,
designcraft→decode-design, figcraft→decode-fig, soundcraft→decode-sound,
wordcraft→decode-word, deckcraft→decode-deck, cadcraft→decode-cad,
gridcraft→decode-grid.

A pasta órfã `assets/apps/artcraft-launcher/` (sem registro no catálogo)
entra na lista de remoção — só com lista aprovada, não apagar por conta.

### B2. Classe CSS herdada

`.craft-suffix` → `.name-suffix` no `index.html` e no `styles.css` juntos.
Não aparece para o visitante; é limpeza de código da vitrine.

### B3. Duplicados com nome original

`assets/app-icons/*craft.png` (13) e os pares em `assets/apps/*.png` não
são referenciados pelo catálogo. Candidatos a remoção **somente com lista
aprovada pelo Kaique** — nada apagado nesta frente.

## C · Decisões do Kaique (não decidir por ele)

1. **DecodeCraft / DecodeCraftX / DecodeClip** colados em CamelCase contra
   o padrão "Decode X" dos outros 21: padronizar para "Decode Craft /
   Decode CraftX / Decode Clip" ou registrar os três como exceção de
   marca (frente generativa). Afeta busca e ordenação A–Z.
2. **Exceção `decodecad`**: o repo canônico do CAD é
   `Kaiqueaurelio/decodecad` (sem hífen), catálogo usa `decode-cad`.
   Registrar como exceção documentada ou renomear o repo (quebra links).

Status: A1–A3 **feito** (texto pronto para a coordenadora aplicar);
B1–B3 **proposto**; C1–C2 **bloqueado por decisão do Kaique**.
