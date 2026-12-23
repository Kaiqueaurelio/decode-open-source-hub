# Launcher conhecer os 23 apps — proposta de catálogo core (23/12/2026)

Estado real hoje: o catálogo interno do Launcher
(`launcher/crates/core/src/catalog.rs`, constante `SUITE`) tem **13 apps**
(Photo…Grid + CAD, ids `*craft`). Os 7 novos (Ani, Texture, Material,
Anything, Loop, Stencil, Font) e os 3 só código-fonte (DecodeCraft,
DecodeCraftX, DecodeClip) não existem para o Launcher: ele não instala,
não atualiza e não abre nenhum deles. O `launcher/README.md` corrigido já
lista os 23 com esse estado explícito; este documento é a proposta técnica
para o código passar a conhecê-los. **Nada aqui foi compilado ou testado** —
é proposta para implementação com build/teste na sequência.

## Por que não é só acrescentar 10 linhas em `SUITE`

1. **Ícones**: `app_icon_png()` embute PNG de
   `launcher/assets/app-icons/<id>.png` e o teste `every_app_has_its_icon`
   exige PNG válido para todo app da `SUITE`. Os 7 novos hoje só têm SVG
   placeholder (`assets/app-icons/decode-<app>.svg` no hub); falta gerar os
   PNG 128px no padrão aprovado e copiá-los para `launcher/assets/app-icons/`.
2. **Testes que assumem o mundo antigo**: `suite_has_thirteen_apps_with_unique_ids`
   exige 13 apps, repo `Kaiqueaurelio/<id>` (exceto CAD) e
   `nome-sem-"decode" + "craft" == id`. Os 13 atuais já apontam para o repo
   do hub (não para `Kaiqueaurelio/photocraft` etc.), então esse teste
   precisa ser reescrito junto — conferir se ele está verde hoje antes de
   mexer.
3. **Formato de pacote diferente**: os 7 publicam `.tar.gz` nas 3 plataformas
   (inclusive Windows e macOS arm64), sem MSI/DMG/AppImage. A seleção de
   asset/instalação do `core`+`native` precisa aceitar tarball portátil
   Windows/macOS e extrair/abrir o binário `decode-<app>(.exe)`.
4. **Integridade**: o Launcher exige SHA-256 (`SHA256SUMS.txt` da release ou
   `digest` da API). As releases `v0.1.0-decode` dos 7 não têm
   `SHA256SUMS.txt` — correção proposta em paralelo (arquivos prontos a
   partir dos digests da API + workflow de publicação gerando o arquivo).
5. **GUI não provada**: os binários Linux atuais exigem GLIBC_2.43 e não
   abrem em Ubuntu 24.04; incluir no Launcher antes da recompilação
   ubuntu-22.04 provada (ver `docs/gui-pos-recompilacao-aceite.md`)
   distribuiria pacote que não abre.
6. **i18n/detalhes**: `tagline` em inglês vira chave de tradução
   (`tr_ctx(app.id, …)`) e `details.rs` tem textos por app; cada app novo
   precisa das linhas correspondentes, senão a UI mostra fallback.

## Entradas propostas (dados conferidos em 23/12/2026)

Cores: usar a cor de marca de cada card do catálogo web ao implementar
(não inventadas aqui). `former_ids`/`former_names`: preencher com os nomes
upstream de cada app quando a identidade interna for conferida.

| id proposto | name | tagline (EN, proposta) | repo | Assets na release | Ícone hoje |
|---|---|---|---|---|---|
| `decode-ani` | Decode Ani | 2D vector animation | `Kaiqueaurelio/decode-ani` | `decode-ani-{linux-x86_64,windows-x64,macos-arm64}.tar.gz` | SVG placeholder |
| `decode-texture` | Decode Texture | 3D texture painting | `Kaiqueaurelio/decode-texture` | `decode-texture-{linux-x86_64,windows-x64,macos-arm64}.tar.gz` | SVG placeholder |
| `decode-material` | Decode Material | Procedural materials | `Kaiqueaurelio/decode-material` | `decode-material-{linux-x86_64,windows-x64,macos-arm64}.tar.gz` | SVG placeholder |
| `decode-anything` | Decode Anything | Explore and recreate software | `Kaiqueaurelio/decode-anything` | `decode-anything-{linux-x86_64,windows-x64,macos-arm64}.tar.gz` | SVG placeholder |
| `decode-loop` | Decode Loop | Music production | `Kaiqueaurelio/decode-loop` | `decode-loop-{linux-x86_64,windows-x64,macos-arm64}.tar.gz` | SVG placeholder |
| `decode-stencil` | Decode Stencil | Cut-file preparation | `Kaiqueaurelio/decode-stencil` | `decode-stencil-{linux-x86_64,windows-x64,macos-arm64}.tar.gz` | SVG placeholder |
| `decode-font` | Decode Font | Font manager | `Kaiqueaurelio/decode-font` | `decode-font-{linux-x86_64,windows-x64,macos-arm64}.tar.gz` | SVG placeholder |
| `decode-craft` | DecodeCraft | Generative AI studio | hub `apps/decode-craft` | só código-fonte — **não** entrar em `SUITE` instalável até ter pacote | PNG no hub |
| `decode-craftx` | DecodeCraftX | Multimodal AI platform | hub `apps/decode-craftx` | só código-fonte — idem | PNG no hub |
| `decode-clip` | DecodeClip | AI video clips | hub `apps/decode-clip` | só código-fonte — idem | PNG no hub |

Observação de modelagem: `DecodeApp` hoje não tem campo de "estado"
(instalável × só catálogo). Para os 3 código-fonte aparecerem no Launcher
sem botão de instalar quebrado, ou se adiciona um campo
`installable: bool`/enum de disponibilidade, ou eles ficam fora da `SUITE`
e só no catálogo web/README. Recomendado: campo explícito, espelhando o
`installers` do `data/software.json`.

## Sequência de implementação sugerida

1. Recompilação ubuntu-22.04 republicada + GUI provada + `SHA256SUMS.txt`
   nas releases dos 7 (pré-requisitos, outras frentes).
2. PNGs 128px dos 7 em `launcher/assets/app-icons/` + entradas em `SUITE`
   (13 → 20 instaláveis) + campo de disponibilidade para os 3 código-fonte
   (20 + 3 catalogados = 23 conhecidos).
3. Seleção de asset tarball portátil (Windows/macOS/Linux) e abertura do
   binário extraído no `native`, com testes de fixture usando os nomes
   reais de asset da tabela acima.
4. Reescrever os testes de catálogo (contagem, repo por app, regra de id)
   e rodar `cargo xtask ci` (fmt, clippy, testes, wasm).
5. Prova ponta a ponta: Launcher instalando e abrindo 1 app de cada grupo
   (original, novo, CAD) e depois os 20 instaláveis, com registro por app.
6. Atualizar `launcher/AGENTS.md`, `docs/decode-launcher-parity.md` e
   `docs/verification.md` (que ainda falam em 13 apps) no mesmo commit.

## Correções de texto já feitas nesta frente (sem build)

Em `launcher/crates/core/src/catalog.rs` (staging): `WEBSITE_URL` do
GitHub Pages morto para `https://decode-open-source-hub.vercel.app/` e
`website()` gerando a âncora real `#card-decode-<slug>` (com os dois
`assert_eq!` do teste ajustados). Build/teste **não** rodaram — conferir
com `cargo test -p decode-launcher-core` ao integrar.

Pendências de decisão no mesmo arquivo, não alteradas: `DISCORD_URL`
aponta para `…/discussions` (404, Discussions não habilitado) e
`LAUNCHER`/`LAUNCHER_REPO` apontam para `Kaiqueaurelio/craft-launcher`,
enquanto os pacotes do Launcher são publicados nas releases do hub —
trocar o repo sem ajustar o parser de auto-update pode quebrar a
atualização do próprio Launcher.
