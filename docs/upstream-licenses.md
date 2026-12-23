# Licenças, atribuições e conformidade

Este documento registra a licença de cada item do catálogo e as obrigações de
atribuição ao redistribuir qualquer app da suíte. Ele não substitui os arquivos
de licença de cada app: em caso de divergência, vale o arquivo no repositório
do app (`LICENSE-MIT`, `LICENSE-APACHE`, `LICENSE`, `NOTICE`, `ATTRIBUTION.md`).

Os apps da suíte são **edições Decode mantidas a partir de código aberto**
originalmente publicado por terceiros (na maior parte, pela equipe ArtCraft).
A Decode Analytics acrescenta a sua linha de manutenção aos avisos, mas
**nunca substitui o titular original** no copyright, no `NOTICE` ou nas
atribuições — remover ou trocar aviso de copyright/atribuição viola os termos
da MIT e da Apache-2.0 (§4(c)).

## Licença por item do catálogo

| # | App | Licença | Onde conferir |
|---|---|---|---|
| 01 | Decode Photo | MIT OR Apache-2.0 | `apps/decode-photo/LICENSE-MIT`, `LICENSE-APACHE`, `NOTICE` |
| 02 | Decode Vector | MIT OR Apache-2.0 | `apps/decode-vector/` (idem) |
| 03 | Decode Film | MIT OR Apache-2.0 | `apps/decode-film/` (idem) |
| 04 | Decode Light | MIT OR Apache-2.0 | `apps/decode-light/` (idem) |
| 05 | Decode PDF | MIT OR Apache-2.0 | `apps/decode-pdf/` (idem) |
| 06 | Decode Effect | MIT OR Apache-2.0 | `apps/decode-effect/` (idem) |
| 07 | Decode Design | MIT OR Apache-2.0 | `apps/decode-design/` (idem) |
| 08 | Decode Fig | MIT OR Apache-2.0 | `apps/decode-fig/` (idem) |
| 09 | Decode Sound | MIT OR Apache-2.0 | `apps/decode-sound/` (idem) |
| 10 | Decode Word | MIT OR Apache-2.0 | `apps/decode-word/` (idem) |
| 11 | Decode Deck | MIT OR Apache-2.0 | `apps/decode-deck/` (idem) |
| 12 | Decode CAD | MIT OR Apache-2.0 | repo canônico `Kaiqueaurelio/decodecad`; cópia histórica em `apps/decode-cad/` |
| 13 | Decode Grid | MIT OR Apache-2.0 | `apps/decode-grid/` (idem) |
| 14 | DecodeCraft | MIT OR Apache-2.0 | `apps/decode-craft/` (idem) |
| 15 | DecodeCraftX | **ainda não definida** | sem arquivo de licença em `apps/decode-craftx/` — uso e redistribuição por terceiros não autorizados além da leitura do código, até a licença ser definida |
| 16 | DecodeClip | **AGPL-3.0** (copyleft, não é licença permissiva) | `apps/decode-clip/LICENSE` |
| 17 | Decode Ani | MIT OR Apache-2.0 | repo `Kaiqueaurelio/decode-ani`: `LICENSE-MIT`, `LICENSE-APACHE`, `NOTICE` |
| 18 | Decode Texture | MIT OR Apache-2.0 | repo `Kaiqueaurelio/decode-texture` (idem) |
| 19 | Decode Material | MIT OR Apache-2.0 | repo `Kaiqueaurelio/decode-material` (idem) |
| 20 | Decode Anything | MIT OR Apache-2.0 | repo `Kaiqueaurelio/decode-anything` (idem) |
| 21 | Decode Loop | MIT OR Apache-2.0 | repo `Kaiqueaurelio/decode-loop` (idem) |
| 22 | Decode Stencil | MIT OR Apache-2.0 | repo `Kaiqueaurelio/decode-stencil` (idem; atribuições em `ASSETS.md`) |
| 23 | Decode Font | MIT OR Apache-2.0 | repo `Kaiqueaurelio/decode-font` (idem) |
| 24 | Decode Launcher | MIT OR Apache-2.0 | `launcher/LICENSE-MIT`, `LICENSE-APACHE`, `NOTICE`, `ATTRIBUTION.md` |

O campo `license`/`licenseUrl` de `data/software.json` reflete esta tabela;
`licenseUrl` aponta para um arquivo de licença, não para a raiz do repositório.

## O próprio Hub

- **Catálogo web e scripts:** MIT (consulte [LICENSE](../LICENSE)). Essa licença
  cobre o Hub, **não** os apps listados — cada app mantém a licença da tabela.
- **Textos e dados editoriais originais:** CC BY 4.0 (consulte
  [LICENSE-DATA.md](../LICENSE-DATA.md)), que exclui marcas e ativos de
  terceiros.

## Marcas

- O nome, a palavra-marca e os logotipos **Decode** (arquivos `decode-*` em
  `docs/brand/` de cada app) são marcas da Decode Analytics e **não** estão
  cobertos pela licença de código do app.
- Arquivos `artcraft-*` eventualmente ainda presentes em `docs/brand/` são
  marcas da **ArtCraft Team**, não da Decode Analytics. Onde existe
  `docs/brand/LICENSE-brand.txt`, ele registra que essas marcas não são open
  source e que versões modificadas devem removê-las e não podem se apresentar
  como produto ArtCraft. Nenhuma edição Decode sugere endosso da ArtCraft Team.

## Checklist de distribuição (cada release)

- [ ] `LICENSE-MIT` e `LICENSE-APACHE` (ou o `LICENSE` AGPL-3.0 do DecodeClip)
      dentro do pacote distribuído.
- [ ] `NOTICE` com o titular original preservado e a linha da edição Decode
      **acrescentada** (nunca substituindo o titular original); aviso de
      modificação quando a Apache-2.0 §4(b) se aplicar.
- [ ] `ATTRIBUTION.md`/`ASSETS.md` incluído ou linkado a partir do pacote.
- [ ] Nenhum logo/nome ArtCraft na UI, no ícone, no instalador ou em nome de
      arquivo da edição Decode.
- [ ] Nome do pacote/binário em `decode-*` (CLI legada com nome original só
      como alias documentado de compatibilidade, quando existir).
- [ ] DecodeCraftX fora de qualquer distribuição enquanto não tiver licença
      definida; DecodeClip distribuído só nos termos da AGPL-3.0, com o
      código-fonte completo correspondente disponível.
