# Comparativo de apps — Decode Open Source Hub

Tabela real dos 23 apps + Decode Launcher, a partir do catálogo (`data/software.json`, conferido campo a campo em 23/12/2026). "Pacote pronto" = `installers: true` no catálogo; não é garantia de que a release do dia já foi republicada — confira a release vigente antes de baixar ou divulgar.

| Nº | App | Categoria | Plataformas | Estágio | Pacote pronto? |
|---|---|---|---|---|---|
| 01 | Decode Photo | Editor de imagens | Windows · Linux | Alpha inicial | Sim — release do hub |
| 02 | Decode Vector | Ilustração vetorial | Windows · Linux | Em desenvolvimento | Sim — release do hub |
| 03 | Decode Film | Editor de vídeo | Windows · Linux | Em desenvolvimento | Sim — release do hub |
| 04 | Decode Light | Biblioteca de fotos e RAW | Windows · Linux | Em desenvolvimento | Sim — release do hub |
| 05 | Decode PDF | Banco de trabalho PDF | Windows · Linux | Alpha inicial | Sim — release do hub |
| 06 | Decode Effect | Motion graphics e VFX | Windows · Linux | Em desenvolvimento | Sim — release do hub |
| 07 | Decode Design | Diagramação e publicação | Windows · Linux | Em desenvolvimento | Sim — release do hub |
| 08 | Decode Fig | Design de interfaces | Windows · Linux | Alpha inicial | Sim — release do hub |
| 09 | Decode Sound | Estação de áudio digital | Windows · Linux | Em desenvolvimento | Sim — release do hub |
| 10 | Decode Word | Processador de texto | Windows · Linux | Em desenvolvimento | Sim — release do hub |
| 11 | Decode Deck | Apresentações | Windows · Linux | Em desenvolvimento | Sim — release do hub |
| 12 | Decode CAD | CAD e desenho técnico | Windows · Linux | Em desenvolvimento | Sim — release do hub (código em `Kaiqueaurelio/decodecad`) |
| 13 | Decode Grid | Planilhas e dados | Windows · Linux | Em desenvolvimento | Sim — release do hub |
| 14 | DecodeCraft | Estúdio de IA generativa | macOS · Windows · Linux | Alpha inicial | Não — só código-fonte |
| 15 | DecodeCraftX | Plataforma multimodal de IA | macOS · Windows · Linux · Web | Em desenvolvimento | Não — só código-fonte |
| 16 | DecodeClip | Vídeo e IA | Linux · Windows · macOS · Docker | Disponível | Não — só código-fonte |
| 17 | Decode Ani | Animação 2D | Windows · Linux · macOS | Alpha inicial | Sim — portátil, release do repo `decode-ani` |
| 18 | Decode Texture | Pintura de textura 3D | Windows · Linux · macOS | Em desenvolvimento | Sim — portátil, release do repo `decode-texture` |
| 19 | Decode Material | Materiais procedurais | Windows · Linux · macOS | Em desenvolvimento | Sim — portátil, release do repo `decode-material` |
| 20 | Decode Anything | Exploração e criação de software | Windows · Linux · macOS | Alpha inicial | Sim — portátil, release do repo `decode-anything` |
| 21 | Decode Loop | Produção musical | Windows · Linux · macOS | Em desenvolvimento | Sim — portátil, release do repo `decode-loop` |
| 22 | Decode Stencil | Preparação de corte | Windows · Linux · macOS | Alpha inicial | Sim — portátil, release do repo `decode-stencil` |
| 23 | Decode Font | Gerenciador de fontes | Windows · Linux · macOS | Alpha inicial | Sim — portátil, release do repo `decode-font` |
| 24 | Decode Launcher | Launchers e utilitários | Windows · Linux · macOS | Alpha inicial (early alpha) | Sim — `.exe`/`.zip` Windows, AppImage Linux, `.tar.gz` macOS |

## Leitura honesta

- 20 de 23 apps + Launcher com pacote pronto no catálogo; 3 só código-fonte (DecodeCraft, DecodeCraftX, DecodeClip).
- Windows/Linux cobrem a linha inteira de pacotes; macOS só em 17–23 + Launcher (14–16 listam macOS como plataforma de código, sem pacote).
- Nenhum app está marcado "Disponível" além do DecodeClip — e justamente ele não tem instalador, então não usar "disponível" como sinônimo de "baixe e instale".
- Licenças: maior parte da suíte MIT OR Apache-2.0; DecodeClip é AGPL-3.0; DecodeCraftX ainda não tem arquivo de licença próprio. Não resumir a suíte como "licenças permissivas".
