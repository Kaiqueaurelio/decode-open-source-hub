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

Cada aplicativo tem código-fonte neste monorepo em `apps/<slug>`, exceto o
Decode CAD, cujo código canônico vive em `Kaiqueaurelio/decodecad` e é
compilado para as releases deste hub, e o Launcher, em `launcher/`.

## Atribuição

Os aplicativos da suíte são edições Decode mantidas neste monorepo a partir
de código aberto. Licenças, avisos e atribuições de origem ficam preservados
em cada diretório (`LICENSE-MIT`, `LICENSE-APACHE`, `NOTICE`,
`ATTRIBUTION.md`). Nunca apresentar um aplicativo como criado do zero pela
Decode quando ele deriva de código aberto de terceiros, e nunca remover
avisos de licença ou atribuição ao atualizar um app.

## Instaladores

Só marcar `installers: true` para quem o workflow
`.github/workflows/build-apps.yml` compila e publica nas releases do hub
(hoje os 13 aplicativos 01–13, para Windows x64 e Linux x86_64) e para o
Decode Launcher. DecodeCraft, DecodeCraftX e DecodeClip são, por enquanto,
somente código-fonte: o card deve dizer "Código-fonte", não
"Instaladores prontos". Não inventar nome de arquivo de release; na dúvida,
linkar a página da última release.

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
