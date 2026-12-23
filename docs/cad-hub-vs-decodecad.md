# Decode CAD — divergência hub × decodecad (23/12/2026)

## Evidência (API pública do GitHub, 23/12/2026)

Existem duas linhas de pacote do mesmo aplicativo, com versões e formatos
diferentes:

| Linha | Release | Assets | Formatos |
|---|---|---|---|
| Hub (`Kaiqueaurelio/decode-open-source-hub`) | `v0.9.4`, 2026-11-06 | `cadcraft-0.9.4-linux-x86_64.tar.gz`, `cadcraft-0.9.4-windows-x64-portable.zip` (entre 108 assets) | Linux x86_64 `.tar.gz`, Windows x64 `.zip` portátil |
| Repo canônico (`Kaiqueaurelio/decodecad`) | `v0.12.1`, 2026-10-25 | 7 assets: `decode-cad-0.12.1-linux-x86_64.AppImage` (+`.zsync`), `.deb`, `.tar.gz`, `decode-cad-0.12.1-windows-x64.msi`, `-windows-x64-portable.zip`, `SHA256SUMS` | Linux AppImage/.deb/.tar.gz, Windows .msi/.zip |

Hoje:

- `data/software.json` (registro 12, `decode-cad`) aponta `sourceUrl` para
  `decodecad`, mas o download para a release do hub. A correção de download
  direto em staging mantém a linha do hub (`cadcraft-0.9.4-…`), para não
  trocar a linha publicada sem decisão.
- O catálogo interno do Launcher (`launcher/crates/core/src/catalog.rs`)
  aponta o CAD para o repo `Kaiqueaurelio/decodecad` com id/stem `cadcraft`,
  mas os assets do `decodecad` se chamam `decode-cad-0.12.1-…` e o arquivo de
  hashes lá é `SHA256SUMS` (sem `.txt`), enquanto o Launcher procura
  `SHA256SUMS.txt`. Ou seja: catálogo web, Launcher e releases não contam a
  mesma história para o CAD.

## Proposta (decisão do Kaique/coordenação)

1. **Uma linha só, a do repo canônico `decodecad`** — é onde o código vive e
   já tem os formatos mais completos (AppImage/.deb/.msi) e hashes.
2. Ao adotar: `data/software.json` passa `downloadWindows`/`downloadLinux`
   para os assets do `decodecad` (e `downloadUrl` para
   `https://github.com/Kaiqueaurelio/decodecad/releases/latest`); o hub para
   de compilar/publicar `cadcraft-*` em `build-apps.yml` (ou mantém só como
   espelho documentado); o Launcher ganha stem `decode-cad` (com `cadcraft`
   como `former_id`) e o `decodecad` publica também `SHA256SUMS.txt`.
3. Alternativa (manter a linha do hub): documentar no README e no catálogo
   que o pacote oficial é o do hub, corrigir o catálogo do Launcher para o
   repo do hub e aposentar/arquivar as releases do `decodecad` para não
   confundir quem baixa.

Sem essa decisão, qualquer "correção" unilateral troca o pacote que o
usuário baixa por outro de versão diferente — por isso esta frente só
documentou e manteve o comportamento atual no JSON.
