# Decode Apps — Open Source Hub

[![Decode Launcher CI](https://github.com/Kaiqueaurelio/decode-open-source-hub/actions/workflows/launcher-ci.yml/badge.svg)](https://github.com/Kaiqueaurelio/decode-open-source-hub/actions/workflows/launcher-ci.yml)
[![Catalog checks](https://github.com/Kaiqueaurelio/decode-open-source-hub/actions/workflows/catalog-check.yml/badge.svg)](https://github.com/Kaiqueaurelio/decode-open-source-hub/actions/workflows/catalog-check.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Rust](https://img.shields.io/badge/Rust-stable-orange.svg?logo=rust)](https://www.rust-lang.org/)

## Vinte e três apps. Uma suíte. Código aberto.

Imagem, vetor, vídeo, foto e RAW, PDF, motion, diagramação, interface, áudio, texto, apresentação, CAD, planilha, animação, textura, material, música, fonte e IA — aplicativos nativos em Rust, gratuitos e open source, mantidos pela **Decode Analytics** a partir de código aberto originalmente publicado por terceiros, com licenças, avisos e atribuições preservados em cada app.

Comece pelo **Decode Launcher** (Windows, Linux e macOS) ou baixe um app avulso na página de releases. Parte da linha já tem pacote pronto; DecodeCraft, DecodeCraftX e DecodeClip estão, por enquanto, só em código-fonte. Confira o estágio de cada app na tabela antes de baixar.

**Recomendado:** o **Decode Launcher** (early alpha) descobre, instala, abre e atualiza os 13 aplicativos originais da suíte, com verificação SHA-256 (os demais têm pacotes nas releases dos próprios repositórios ou são somente código-fonte). Prefere um app só? Cada aplicativo com pacote pronto também está na [página de releases](https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest) do hub ou, no caso de Ani, Texture, Material, Anything, Loop, Stencil e Font, nas releases do repositório próprio.

<p align="center">
  <a href="https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest/download/decode-launcher.exe"><img src="https://img.shields.io/badge/Decode%20Launcher-Windows%20.exe-101014?style=for-the-badge&logo=windows&logoColor=white" alt="Baixar Decode Launcher para Windows"></a>
  <a href="https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest/download/decode-launcher-windows-x64.zip"><img src="https://img.shields.io/badge/Windows-Port%C3%A1til%20.zip-238636?style=for-the-badge&logo=windows&logoColor=white" alt="Baixar Decode Launcher portátil para Windows"></a>
  <a href="https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest/download/decode-launcher-linux-x86_64.AppImage"><img src="https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black" alt="Baixar Decode Launcher AppImage para Linux"></a>
  <a href="https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest/download/decode-launcher-macos.tar.gz"><img src="https://img.shields.io/badge/macOS-.tar.gz-000000?style=for-the-badge&logo=apple&logoColor=white" alt="Baixar Decode Launcher para macOS"></a>
</p>

<p align="center">
  <a href="https://decode-open-source-hub.vercel.app"><img src="https://img.shields.io/badge/Cat%C3%A1logo%20Web-Online-00C7B7?style=flat-square&logo=vercel&logoColor=white" alt="Catálogo Web Online"></a>
  <a href="https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest"><img src="https://img.shields.io/badge/GitHub-Release%20mais%20recente-8957e5?style=flat-square&logo=github&logoColor=white" alt="Release mais recente"></a>
  <a href="https://github.com/Kaiqueaurelio/decode-open-source-hub/archive/refs/heads/main.zip"><img src="https://img.shields.io/badge/C%C3%B3digo--Fonte-.ZIP-gray?style=flat-square&logo=github" alt="Código-fonte completo"></a>
</p>

> No Linux, o AppImage permite escolher uma pasta de instalação personalizada em Configurações; novos aplicativos serão instalados nessa pasta em formato AppImage. O Launcher está em estágio **early alpha** — confira a [release mais recente](https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest) antes de baixar.

## A linha

| Nº | Categoria | Aplicativo | O que faz | Estágio | Disponibilidade | Plataformas | Código-fonte |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 01 | Editor de imagens | **Decode Photo** | Camadas, máscaras, ajustes, texto e PSD em editor nativo em Rust. | Alpha inicial | Instaladores prontos | Windows · Linux | [apps/decode-photo](apps/decode-photo/) |
| 02 | Ilustração vetorial | **Decode Vector** | Ilustração vetorial rápida e open source, em Rust puro. | Em desenvolvimento | Instaladores prontos | Windows · Linux | [apps/decode-vector](apps/decode-vector/) |
| 03 | Editor de vídeo | **Decode Film** | Timeline multipista, composição em tempo real, cor e áudio, em Rust. | Em desenvolvimento | Instaladores prontos | Windows · Linux | [apps/decode-film](apps/decode-film/) |
| 04 | Biblioteca de fotos e RAW | **Decode Light** | Biblioteca fotográfica e revelação RAW na sua máquina. | Em desenvolvimento | Instaladores prontos | Windows · Linux | [apps/decode-light](apps/decode-light/) |
| 05 | Banco de trabalho PDF | **Decode PDF** | Leia, organize, combine, divida e proteja PDFs. | Alpha inicial | Instaladores prontos | Windows · Linux | [apps/decode-pdf](apps/decode-pdf/) |
| 06 | Motion graphics e VFX | **Decode Effect** | Motion graphics e efeitos visuais open source, em Rust. | Em desenvolvimento | Instaladores prontos | Windows · Linux | [apps/decode-effect](apps/decode-effect/) |
| 07 | Diagramação e publicação | **Decode Design** | Diagramação e publicação open source, em Rust. | Em desenvolvimento | Instaladores prontos | Windows · Linux | [apps/decode-design](apps/decode-design/) |
| 08 | Design de interfaces | **Decode Fig** | Design de interfaces e prototipagem open source, em Rust. | Alpha inicial | Instaladores prontos | Windows · Linux | [apps/decode-fig](apps/decode-fig/) |
| 09 | Estação de áudio digital | **Decode Sound** | Gravação, edição e mixagem de áudio em Rust. | Em desenvolvimento | Instaladores prontos | Windows · Linux | [apps/decode-sound](apps/decode-sound/) |
| 10 | Processador de texto | **Decode Word** | Processamento de texto rápido e open source, em Rust. | Em desenvolvimento | Instaladores prontos | Windows · Linux | [apps/decode-word](apps/decode-word/) |
| 11 | Apresentações | **Decode Deck** | Apresentações e slides dinâmicos, em Rust. | Em desenvolvimento | Instaladores prontos | Windows · Linux | [apps/decode-deck](apps/decode-deck/) |
| 12 | CAD e desenho técnico | **Decode CAD** | CAD 2D/3D open source para desenho técnico, em Rust. | Em desenvolvimento | Instaladores prontos | Windows · Linux | [Kaiqueaurelio/decodecad](https://github.com/Kaiqueaurelio/decodecad) |
| 13 | Planilhas e dados | **Decode Grid** | Planilhas e análise de dados open source, em Rust. | Em desenvolvimento | Instaladores prontos | Windows · Linux | [apps/decode-grid](apps/decode-grid/) |
| 14 | Estúdio de IA generativa | **DecodeCraft** | Estúdio de IA generativa para imagens, splats 3D e áudio em Rust. | Alpha inicial | Código-fonte | macOS · Windows · Linux | [apps/decode-craft](apps/decode-craft/) |
| 15 | Plataforma multimodal de IA | **DecodeCraftX** | Plataforma multimodal de criação e IA generativa com Tauri e React. | Em desenvolvimento | Código-fonte | macOS · Windows · Linux · Web | [apps/decode-craftx](apps/decode-craftx/) |
| 16 | Vídeo e IA | **DecodeClip** | Vídeos longos viram clipes verticais com reenquadramento e legendas dinâmicas. | Disponível | Código-fonte | Linux · Windows · macOS · Docker | [apps/decode-clip](apps/decode-clip/) |
| 17 | Animação 2D | **Decode Ani** | Animação vetorial 2D em Rust, quadro a quadro e com interpolação. | Alpha inicial | Pacotes prontos (repo próprio) | Windows · Linux · macOS | [decode-ani](https://github.com/Kaiqueaurelio/decode-ani) |
| 18 | Pintura de textura 3D | **Decode Texture** | Pintura de texturas 3D com visão UV e camadas. | Em desenvolvimento | Pacotes prontos (repo próprio) | Windows · Linux · macOS | [decode-texture](https://github.com/Kaiqueaurelio/decode-texture) |
| 19 | Materiais procedurais | **Decode Material** | Materiais procedurais por nós, com prévia 3D ao vivo. | Em desenvolvimento | Pacotes prontos (repo próprio) | Windows · Linux · macOS | [decode-material](https://github.com/Kaiqueaurelio/decode-material) |
| 20 | Exploração e criação de software | **Decode Anything** | Explore como um software funciona e construa a sua versão, com plano e verificações. | Alpha inicial | Pacotes prontos (repo próprio) | Windows · Linux · macOS | [decode-anything](https://github.com/Kaiqueaurelio/decode-anything) |
| 21 | Produção musical | **Decode Loop** | Estúdio de produção musical e criação de beats em Rust. | Em desenvolvimento | Pacotes prontos (repo próprio) | Windows · Linux · macOS | [decode-loop](https://github.com/Kaiqueaurelio/decode-loop) |
| 22 | Preparação de corte | **Decode Stencil** | Preparação de arquivos para corte — bem no início. | Alpha inicial | Pacotes prontos (repo próprio) | Windows · Linux · macOS | [decode-stencil](https://github.com/Kaiqueaurelio/decode-stencil) |
| 23 | Gerenciador de fontes | **Decode Font** | Gerenciador de fontes multiplataforma da suíte. | Alpha inicial | Pacotes prontos (repo próprio) | Windows · Linux · macOS | [decode-font](https://github.com/Kaiqueaurelio/decode-font) |
| 24 | Launchers e utilitários | **Decode Launcher** | Descobre, instala, abre e atualiza os apps da suíte — early alpha. | Alpha inicial | Instaladores prontos | Windows · Linux · macOS | [launcher](launcher/) |

Os 13 primeiros aplicativos são compilados para **Windows x64** (`.zip` portátil) e **Linux x86_64** (`.tar.gz`) e publicados nas [releases deste hub](https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest) — o catálogo web e o `data/software.json` trazem o link direto de cada pacote. Não há pacote macOS nem AppImage dos 13 na release atual (AppImage, hoje, só o do Decode Launcher). Ani, Texture, Material, Anything, Loop, Stencil e Font têm pacotes portáteis (`.tar.gz` para Windows x64, Linux x86_64 e macOS arm64) nas releases dos próprios repositórios. DecodeCraft, DecodeCraftX e DecodeClip são, por enquanto, somente código-fonte.

O **Decode CAD** tem o código canônico em [Kaiqueaurelio/decodecad](https://github.com/Kaiqueaurelio/decodecad); o pipeline deste hub compila a partir de lá. A pasta `apps/decode-cad` é uma cópia histórica e não é a fonte de compilação. Atenção: existem duas linhas de pacote do CAD — a deste hub (release v0.9.4, `cadcraft-0.9.4-…`, Windows/Linux) e a do repositório decodecad (v0.12.1, com AppImage, .deb, .msi e SHA256SUMS). O catálogo aponta para a linha do hub; ver `docs/cad-hub-vs-decodecad.md`.

## Princípios

1. **Código aberto** — cada app mantém a licença do seu código (MIT OR Apache-2.0 na maior parte da suíte; DecodeClip é AGPL-3.0), com avisos e atribuições preservados. Leia, faça fork, construa em cima — nos termos de cada licença.
2. **Nativo, sem invólucro** — na linha principal em Rust, aplicativos compilados para Windows, Linux e, em parte da linha, macOS, com aceleração por GPU. Sem Electron nem web views pesadas nessa linha (DecodeCraftX usa Tauri e React).
3. **Familiar desde o primeiro dia** — layouts, ferramentas e atalhos que profissionais já conhecem.
4. **Seus arquivos, sua máquina** — tudo roda localmente, sem nuvem obrigatória.
5. **Pronto para agentes** — CLI, canal de eventos JSON e servidores MCP para automação e agentes de IA.
6. **Também no navegador** — parte da suíte compila para WebAssembly e roda em uma aba do navegador.

## Também da Decode

**DecodeCraft**, **DecodeCraftX** e **DecodeClip** são a frente generativa da suíte: imagens, 3D, vídeo e clipes com IA, no mesmo monorepo. Por enquanto, os três estão só em código-fonte; o DecodeClip é AGPL-3.0 e o DecodeCraftX ainda não tem arquivo de licença próprio — confira o repositório antes de usar ou redistribuir.

## Catálogo web

O catálogo em [decode-open-source-hub.vercel.app](https://decode-open-source-hub.vercel.app) apresenta a linha completa com busca, filtros por estágio e plataforma, ordenação e modos de grade e tabela. Os dados vivem em [`data/software.json`](data/software.json).

### Executar localmente

Requer Python 3 apenas para servir os arquivos; não exige Node.js, npm ou compilação.

```bash
git clone https://github.com/Kaiqueaurelio/decode-open-source-hub.git
cd decode-open-source-hub
python3 -m http.server 8080
```

Abra http://localhost:8080. Use um servidor HTTP porque a interface carrega `data/software.json`; abrir `index.html` diretamente pode ser bloqueado pelo navegador.

## Estrutura do projeto

- `index.html`, `styles.css`, `app.js` — catálogo web (hero, linha de apps, princípios e CTA).
- `data/software.json` e `data/schema.json` — registros e esquema do catálogo.
- `apps/decode-*` — código-fonte de 16 aplicativos da suíte neste monorepo; Ani, Texture, Material, Anything, Loop, Stencil e Font vivem em repositórios próprios na conta Kaiqueaurelio (decode-ani, decode-texture, decode-material, decode-anything, decode-loop, decode-stencil, decode-font), com pacotes portáteis para Linux, Windows e macOS nas releases de cada repositório.
- `launcher/` — código-fonte Rust do Decode Launcher (crates de catálogo/release, backend nativo, UI egui, shell desktop, WebAssembly e empacotamento).
- `assets/app-icons/` e `assets/apps/` — ícones e telas dos aplicativos usados no catálogo.
- `scripts/validate_catalog.py` — validação do catálogo; `scripts/update_static_cards.py` — regenera os cards estáticos do `index.html`.
- `tests/` — testes automatizados do catálogo e da página.
- `docs/catalog-guidelines.md` — regras de manutenção do catálogo e de atribuição.
- `docs/decode-launcher-parity.md` — matriz de paridade funcional do Decode Launcher.
- `.github/workflows/build-apps.yml` — compila e publica os 13 aplicativos com instalador.

## Validar e testar

```bash
python3 scripts/validate_catalog.py
python3 -m unittest discover -s tests -v
```

## Compilar e testar o launcher Rust

Requer Rust estável, Cargo e dependências nativas da plataforma.

```bash
cd launcher
cargo fmt --all -- --check
cargo test --workspace --locked
```

Para compilar um aplicativo da suíte, entre no diretório dele, por exemplo `cd apps/decode-photo && cargo run --release`.

## Licenças e atribuição

- Código do Decode Open Source Hub: MIT, veja [LICENSE](LICENSE).
- Textos e dados editoriais originais: CC BY 4.0, veja [LICENSE-DATA.md](LICENSE-DATA.md).
- Código do Decode Launcher: MIT OR Apache-2.0, veja `launcher/LICENSE-MIT` e `launcher/LICENSE-APACHE`.
- Cada aplicativo mantém suas licenças e avisos no próprio diretório (`LICENSE-MIT`, `LICENSE-APACHE`, `NOTICE`, `ATTRIBUTION.md`); o DecodeClip é AGPL-3.0. O DecodeCraftX ainda não tem arquivo de licença próprio — até isso ser definido, não presuma permissão de uso ou redistribuição além da leitura do código.
- Marcas, nomes e ativos de terceiros mantêm seus termos próprios.

## Atualização do catálogo

Ao atualizar a suíte, mantenha `data/software.json`, `data/schema.json`, o validador, os testes, os cards estáticos e este README sincronizados — veja [docs/catalog-guidelines.md](docs/catalog-guidelines.md).

---

**Decode Open Source Hub** — vinte e três aplicativos open source e o Decode Launcher, mantidos pela Decode Analytics. Código aberto · Grátis · Confira estágio e plataforma de cada app antes de baixar.
