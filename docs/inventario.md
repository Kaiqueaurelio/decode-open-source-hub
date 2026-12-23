# Inventário — 23 apps + Launcher

> Responsável: André (Financeiro) · Conferido em **23/12/2026** via API pública do GitHub (`data/software.json` do Hub na branch `main`, lista de repositórios e releases de `Kaiqueaurelio`) — nenhum número estimado. Tamanhos de pacote são os da release vigente na data; "tamanho do repo" é o campo `size` da API do GitHub (KB convertidos para MiB), que inclui o histórico Git.

## Resumo

- **24 registros no catálogo**: 23 apps + Decode Launcher.
- **21 de 24 com instalador declarado** no catálogo. Os 3 sem instalador são os de IA/vídeo: DecodeCraft, DecodeCraftX e DecodeClip — não prometer instalador deles em material comercial.
- **Plataformas**: os 13 apps do monorepo declaram Windows/Linux (sem macOS); os 7 de repos separados e o Launcher declaram Windows/Linux/macOS. Não anunciar "suíte completa para Mac".
- **Releases vigentes conferidas**: Hub `v0.9.4` (108 arquivos, ~2.175 MiB no total) e `v0.1.0-decode` em cada um dos 7 repos separados (3 pacotes por app, um por sistema).

## Os 24 registros

| Nº | App | Categoria | Onde vive o código | Plataformas (catálogo) | Instalador | Estado | Licença |
|---|---|---|---|---|---|---|---|
| 01 | Decode Photo | Editor de imagens | monorepo `apps/decode-photo` | Windows, Linux | sim | Alpha inicial | MIT OR Apache-2.0 |
| 02 | Decode Vector | Ilustração vetorial | monorepo `apps/decode-vector` | Windows, Linux | sim | Em desenvolvimento | MIT OR Apache-2.0 |
| 03 | Decode Film | Editor de vídeo | monorepo `apps/decode-film` | Windows, Linux | sim | Em desenvolvimento | MIT OR Apache-2.0 |
| 04 | Decode Light | Biblioteca de fotos e RAW | monorepo `apps/decode-light` | Windows, Linux | sim | Em desenvolvimento | MIT OR Apache-2.0 |
| 05 | Decode PDF | Banco de trabalho PDF | monorepo `apps/decode-pdf` | Windows, Linux | sim | Alpha inicial | MIT OR Apache-2.0 |
| 06 | Decode Effect | Motion graphics e VFX | monorepo `apps/decode-effect` | Windows, Linux | sim | Em desenvolvimento | MIT OR Apache-2.0 |
| 07 | Decode Design | Diagramação e publicação | monorepo `apps/decode-design` | Windows, Linux | sim | Em desenvolvimento | MIT OR Apache-2.0 |
| 08 | Decode Fig | Design de interfaces | monorepo `apps/decode-fig` | Windows, Linux | sim | Alpha inicial | MIT OR Apache-2.0 |
| 09 | Decode Sound | Estação de áudio digital | monorepo `apps/decode-sound` | Windows, Linux | sim | Em desenvolvimento | MIT OR Apache-2.0 |
| 10 | Decode Word | Processador de texto | monorepo `apps/decode-word` | Windows, Linux | sim | Em desenvolvimento | MIT OR Apache-2.0 |
| 11 | Decode Deck | Apresentações | monorepo `apps/decode-deck` | Windows, Linux | sim | Em desenvolvimento | MIT OR Apache-2.0 |
| 12 | Decode CAD | CAD e desenho técnico | `apps/decode-cad` no monorepo; fonte canônica no repo `Kaiqueaurelio/decodecad` | Windows, Linux | sim | Em desenvolvimento | MIT OR Apache-2.0 |
| 13 | Decode Grid | Planilhas e dados | monorepo `apps/decode-grid` | Windows, Linux | sim | Em desenvolvimento | MIT OR Apache-2.0 |
| 14 | DecodeCraft | Estúdio de IA generativa | monorepo `apps/decode-craft` | macOS, Windows, Linux | **não** | Alpha inicial | MIT OR Apache-2.0 |
| 15 | DecodeCraftX | Plataforma multimodal de IA | monorepo `apps/decode-craftx` | macOS, Windows, Linux, Web | **não** | Em desenvolvimento | **Sem arquivo de licença localizado** — ver `docs/licencas-resumo.md` |
| 16 | DecodeClip | Vídeo e IA | monorepo `apps/decode-clip` | Linux, Windows, macOS, Docker | **não** | Disponível | **AGPL-3.0** |
| 17 | Decode Ani | Animação 2D | repo `Kaiqueaurelio/decode-ani` | Windows, Linux, macOS | sim | Alpha inicial | MIT OR Apache-2.0* |
| 18 | Decode Texture | Pintura de textura 3D | repo `Kaiqueaurelio/decode-texture` | Windows, Linux, macOS | sim | Em desenvolvimento | MIT OR Apache-2.0* |
| 19 | Decode Material | Materiais procedurais | repo `Kaiqueaurelio/decode-material` | Windows, Linux, macOS | sim | Em desenvolvimento | MIT OR Apache-2.0* |
| 20 | Decode Anything | Exploração e criação de software | repo `Kaiqueaurelio/decode-anything` | Windows, Linux, macOS | sim | Alpha inicial | MIT OR Apache-2.0* |
| 21 | Decode Loop | Produção musical | repo `Kaiqueaurelio/decode-loop` | Windows, Linux, macOS | sim | Em desenvolvimento | MIT OR Apache-2.0* |
| 22 | Decode Stencil | Preparação de corte | repo `Kaiqueaurelio/decode-stencil` | Windows, Linux, macOS | sim | Alpha inicial | MIT OR Apache-2.0* |
| 23 | Decode Font | Gerenciador de fontes | repo `Kaiqueaurelio/decode-font` | Windows, Linux, macOS | sim | Alpha inicial | MIT OR Apache-2.0* |
| 24 | **Decode Launcher** | Launchers e utilitários | monorepo `launcher/` | Windows, Linux, macOS | sim | Alpha inicial | MIT OR Apache-2.0 |

\* Licença real pelos arquivos dos repos (`LICENSE-MIT` + `LICENSE-APACHE` + `NOTICE`), conforme auditoria do Miguel (23/12/2026). O catálogo ainda declara só "Apache-2.0" para os 7 — correção pendente na frente de catálogo. O GitHub detecta apenas Apache-2.0 nesses repos porque há dois arquivos de licença.

## Tamanhos conferidos (23/12/2026, API pública)

### Repositórios

| Repo | Tamanho (API) | Último push |
|---|---|---|
| `decode-open-source-hub` (monorepo: 16 apps + Launcher + site) | ~234,8 MiB | 22/12/2026 |
| `decode-ani` | ~16,5 MiB | 23/12/2026 |
| `decode-texture` | ~34,1 MiB | 23/12/2026 |
| `decode-material` | ~65,9 MiB | 23/12/2026 |
| `decode-anything` | ~29,9 MiB | 23/12/2026 |
| `decode-loop` | ~32,6 MiB | 23/12/2026 |
| `decode-stencil` | ~6,1 MiB | 23/12/2026 |
| `decode-font` | ~3,7 MiB | 23/12/2026 |
| `decodecad` (fonte canônica do Decode CAD) | ~14,0 MiB | 01/11/2026 |

### Pacotes da release vigente — 7 apps separados (`v0.1.0-decode`, 22/12/2026)

| App | Linux x86_64 | macOS arm64 | Windows x64 | Total |
|---|---|---|---|---|
| Decode Ani | 25,60 MiB | 21,65 MiB | 23,36 MiB | 70,6 MiB |
| Decode Texture | 39,44 MiB | 33,60 MiB | 36,52 MiB | 109,6 MiB |
| Decode Material | 62,66 MiB | 56,56 MiB | 59,23 MiB | 178,5 MiB |
| Decode Anything | 28,44 MiB | 22,87 MiB | 25,36 MiB | 76,7 MiB |
| Decode Loop | 14,77 MiB | 11,32 MiB | 12,33 MiB | 38,4 MiB |
| Decode Stencil | 59,16 MiB | 50,50 MiB | 51,49 MiB | 161,1 MiB |
| Decode Font | 36,19 MiB | 30,35 MiB | 33,20 MiB | 99,7 MiB |

### Pacotes da release vigente do Hub (`v0.9.4`, 108 arquivos, ~2.175 MiB)

A release do Hub mistura pacotes atuais, versões anteriores dos mesmos apps e pacotes `*-release-package.tar.gz`. Tamanhos dos pacotes 0.9.4 por app (Linux / Windows portátil):

| App | Linux 0.9.4 | Windows 0.9.4 |
|---|---|---|
| Decode Photo | 36,99 MiB | 37,51 MiB |
| Decode Vector | 44,85 MiB | 45,75 MiB |
| Decode Film | 26,30 MiB | 25,39 MiB |
| Decode Light | 29,19 MiB | 27,68 MiB |
| Decode PDF | 30,07 MiB | 29,14 MiB |
| Decode Effect | 35,72 MiB | 35,48 MiB |
| Decode Design | 35,94 MiB | 34,91 MiB |
| Decode Fig | 26,10 MiB | 24,55 MiB |
| Decode Sound | 15,41 MiB | 13,44 MiB |
| Decode Word | 29,61 MiB | 28,06 MiB |
| Decode Deck | 21,89 MiB | 20,84 MiB |
| Decode CAD | 21,62 MiB | 20,54 MiB |
| Decode Grid | 16,29 MiB | 14,85 MiB |
| Decode Launcher | AppImage 13,39 MiB · tar.gz 13,89 MiB | zip 13,14 MiB · exe 24,05 MiB · macOS tar.gz 11,91 MiB |

Sem instalador (só pacote de código/release-package na v0.9.4): DecodeCraft 37,29 MiB, DecodeCraftX 10,84 MiB, DecodeClip 28,20 MiB.

O repo `decodecad` tem release própria `v0.12.1` (7 arquivos, ~294,9 MiB: AppImage, .deb, .msi, portátil etc.) — é a fonte canônica do CAD, mas o catálogo divulga o pacote do Hub; alinhar qual é o canal oficial do CAD é decisão pendente.

## Repos de suporte (não são apps, não vender como produto)

`decode-libs`, `decode-fonts`, `decode-i18n`, `decode-ai-integrations`, `decode-services` — infraestrutura da suíte, custo zero, fora do catálogo.

## Pendências declaradas

1. Licença do CraftX não localizada (bloqueia comercialização — `docs/licencas-resumo.md`).
2. Catálogo subdeclara a licença dos 7 apps separados.
3. Abertura real (GUI) de cada instalador não é atestada por este inventário — é a frente de testes/releases. "Instalador: sim" significa declarado no catálogo e presente na release conferida, não "provado abrindo".
4. Release do Hub acumula versões antigas (0.9.1–0.9.4) na mesma release — organização, não custo (ver `docs/custo-zero-e-plano-b.md`).
