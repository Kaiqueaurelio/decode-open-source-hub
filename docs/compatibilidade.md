# Compatibilidade — estado real em 23/12/2026

Matriz conferida nas releases publicadas (API pública do GitHub, 23/12/2026),
não no prometido pelos documentos de paridade. "—" = sem asset na release
conferida. Atualizar esta página a cada republicação de release.

## Resumo por grupo

| Grupo | Windows | Linux | macOS | Launcher instala hoje? | SHA-256 |
|---|---|---|---|---|---|
| 13 originais (Photo, Vector, Film, Light, PDF, Effect, Design, Fig, Sound, Word, Deck, CAD, Grid) | x64 `.zip` portátil (`<nome>craft-0.9.4-windows-x64-portable.zip`) | x86_64 `.tar.gz` (`<nome>craft-0.9.4-linux-x86_64.tar.gz`); sem AppImage | — | Sim, são os 13 do catálogo interno do Launcher (instalação/abertura por app ainda sem prova registrada) | `SHA256SUMS.txt` na release do hub |
| 7 novos (Ani, Texture, Material, Anything, Loop, Stencil, Font) | x64 `.tar.gz` portátil (não é instalador `.exe`/`.msi`) | x86_64 `.tar.gz`, **exige GLIBC_2.43 — não abre em Ubuntu 24.04 (glibc 2.39)**; recompilação em ubuntu-22.04 em andamento em outra frente | arm64 `.tar.gz` apenas (sem Intel/universal) | Não — fora do catálogo interno do Launcher | Sem `SHA256SUMS.txt` na release `v0.1.0-decode` (correção proposta) |
| DecodeCraft / DecodeCraftX / DecodeClip | código-fonte | código-fonte | código-fonte (CraftX também Web; Clip também Docker, segundo o catálogo) | Não | — |
| Decode Launcher (early alpha) | x64 `.exe` + `.zip` portátil | x86_64 `.AppImage` + `.tar.gz` | `.tar.gz` (arquitetura não indicada no nome do arquivo) | Atualiza a si mesmo (documentado; sem prova registrada nesta data) | `SHA256SUMS.txt` e `SHA256SUMS-AppImage.txt` na release do hub |

## Releases conferidas

- Hub `decode-open-source-hub`: `v0.9.4`, publicada em 2026-11-06, 108 assets
  (inclui pacotes Linux antigos 0.9.1–0.9.3 acumulados e 16 pacotes
  `decode-*-release-package.tar.gz` sem documentação do conteúdo).
- 7 novos: uma release `v0.1.0-decode` por repositório, publicadas em
  22/12/2026, 3 assets cada (Linux x86_64, Windows x64, macOS arm64), sem
  `SHA256SUMS.txt`. Abertura de GUI não provada em nenhuma plataforma até
  esta data; no Linux atual o binário nem abre em Ubuntu 24.04 (GLIBC_2.43).
- Decode CAD tem duas linhas: hub `v0.9.4` (`cadcraft-0.9.4-…`, Windows/Linux)
  e repositório `decodecad` `v0.12.1` (AppImage, `.deb`, `.tar.gz`, `.msi`,
  `.zip` portátil e `SHA256SUMS`, publicada em 2026-10-25). Ver
  `docs/cad-hub-vs-decodecad.md`.

## O que os documentos prometem e a release ainda não entrega

- MSI/DMG/.deb/.rpm/Flatpak/FreeBSD/pacote web do Launcher e dos apps:
  descritos em `launcher/README.md`, `launcher/AGENTS.md` e
  `docs/decode-launcher-parity.md` como paridade planejada; nenhum desses
  formatos está na release mais recente do hub.
- AppImage dos 13 originais: não existe na release `v0.9.4`; só o Launcher
  tem AppImage.
- macOS dos 13 originais: sem asset na release do hub.
- Linux aarch64/ARM64 e Windows ARM64/x86: sem asset conferido em nenhum grupo.

## Critério para mudar uma célula desta matriz

Só marcar um formato/plataforma como disponível quando o asset existir na
release publicada **e**, para "instalador pronto", houver prova de abertura
da GUI e de instalação/abertura pelo Launcher (ver
`docs/gui-pos-recompilacao-aceite.md`).
