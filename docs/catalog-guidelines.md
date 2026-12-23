# Diretrizes do Catálogo Decode

## Escopo

O catálogo apresenta a linha completa da suíte Decode, na ordem numerada
01–23, mais o **Decode Launcher** como utilitário recomendado:

01 Decode Photo · 02 Decode Vector · 03 Decode Film · 04 Decode Light ·
05 Decode PDF · 06 Decode Effect · 07 Decode Design · 08 Decode Fig ·
09 Decode Sound · 10 Decode Word · 11 Decode Deck · 12 Decode CAD ·
13 Decode Grid · 14 DecodeCraft · 15 DecodeCraftX · 16 DecodeClip ·
17 Decode Ani · 18 Decode Texture · 19 Decode Material ·
20 Decode Anything · 21 Decode Loop · 22 Decode Stencil · 23 Decode Font ·
24 Decode Launcher.

Onde vive o código de cada um:

- **01–11, 13–16** (Photo…Deck, Grid, DecodeCraft, DecodeCraftX, DecodeClip):
  neste monorepo, em `apps/<slug>`.
- **12 Decode CAD:** código canônico em `Kaiqueaurelio/decodecad`, compilado
  para as releases deste hub; `apps/decode-cad/` é cópia histórica.
- **17–23** (Ani, Texture, Material, Anything, Loop, Stencil, Font):
  repositório próprio de cada app (`Kaiqueaurelio/decode-ani` etc.), com
  releases próprias.
- **24 Decode Launcher:** neste monorepo, em `launcher/`.

## Atribuição e licenças

Os aplicativos da suíte são edições Decode mantidas a partir de código aberto
originalmente publicado por terceiros. Licenças, avisos e atribuições de
origem ficam preservados em cada diretório/repositório (`LICENSE-MIT`,
`LICENSE-APACHE`, `NOTICE`, `ATTRIBUTION.md`). Nunca apresentar um aplicativo
como criado do zero pela Decode quando ele deriva de código aberto de
terceiros, e nunca remover ou **substituir** avisos de copyright/atribuição
ao atualizar um app — a linha da edição Decode se **acrescenta** ao aviso
original, como no `NOTICE` do Launcher.

O campo `license` de cada registro declara a licença real do app e
`licenseUrl` aponta para um arquivo de licença (não para a raiz do
repositório):

- **MIT OR Apache-2.0:** 01–14, 17–23 e o Launcher (dual-license; os dois
  arquivos de licença existem em cada app/repo).
- **AGPL-3.0:** 16 DecodeClip — copyleft; nunca descrever a suíte inteira como
  "licenças permissivas".
- **DecodeCraftX (15):** sem arquivo de licença próprio por enquanto; o
  catálogo registra "Ver repositório" e não se inventa licença para ele.
  Sem licença definida, não é open source para terceiros.

A tabela completa e o checklist de distribuição estão em
[upstream-licenses.md](upstream-licenses.md).

## Instaladores

Só marcar `installers: true` para quem tem pacote publicado de verdade:

- **01–13 e o Launcher:** compilados e publicados nas releases deste hub
  (workflow `.github/workflows/build-apps.yml` e o do Launcher).
- **17–23:** pacotes publicados nas releases do repositório próprio de cada
  app; o catálogo linka a release de lá.
- **14–16** (DecodeCraft, DecodeCraftX, DecodeClip): somente código-fonte por
  enquanto; o card deve dizer "Código-fonte", não "Instaladores prontos".

Não inventar nome de arquivo de release; na dúvida, linkar a página da última
release. Se um README disser "sem release ainda" e o catálogo disser o
contrário, alinhar os dois antes de publicar.

## Registros e metadados

Cada registro de `data/software.json` contém `number`, `slug`, `name`,
`icon`, `hero`, `category`, `kind`, `tagline`, `description`, `platforms`,
`installers`, `license`, `licenseUrl`, `websiteUrl`, `sourceUrl`,
`downloadUrl`, `tags`, `stage` e `featured`. Ícone e hero precisam existir
no repositório. Plataformas listadas são as com instalador publicado ou
suporte já declarado pelo app — não prometer macOS/Web sem pacote ou
suporte comprovado.

## Manutenção

Ao mudar o catálogo, atualizar juntos: `data/software.json`,
`data/schema.json`, `scripts/validate_catalog.py`, `tests/`, os cards
estáticos (`python3 scripts/update_static_cards.py`), o README raiz e
`apps/README.md`. Rodar antes de publicar:

```bash
python3 scripts/validate_catalog.py
python3 -m unittest discover -s tests -v
```
