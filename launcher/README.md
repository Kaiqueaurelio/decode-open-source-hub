> **Decode Launcher:** central oficial da suíte de aplicativos criativos Decode. Uma solução moderna em Rust para instalar, gerenciar e atualizar ferramentas de código aberto com alto desempenho, segurança e respeito à privacidade.

<p align="center">
  <a href="https://decode-open-source-hub.vercel.app/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/brand/decode-logo-white.svg">
      <img alt="Decode" src="docs/brand/decode-logo.svg" width="200">
    </picture>
  </a>
</p>

<p align="center">
  <img src="assets/app-icon/hicolor/256x256/apps/com.decode.launcher.png" width="128" height="128" alt="Ícone do Decode Launcher: símbolo geométrico decode em azul e ciano">
</p>

<h1 align="center">Decode Launcher</h1>

<p align="center">
  <b>Um único lugar para instalar, atualizar e abrir os aplicativos da Decode App Suite, construído em puro Rust.</b><br>
  Hoje o Launcher instala os 13 aplicativos originais: DecodePhoto, DecodeLight, DecodeFilm, DecodeDesign, DecodeVector, DecodePdf, DecodeEffect, DecodeWord,<br>
  DecodeDeck, DecodeGrid, DecodeCAD, DecodeSound e DecodeFig. Os demais aplicativos do catálogo (23 no total) estão listados
  abaixo com o estado real de cada um: pacotes nas releases dos próprios repositórios ou somente código-fonte,
  ainda sem instalação pelo Launcher.
</p>

<p align="center">
  <img alt="100% Rust" src="https://img.shields.io/badge/100%25-Rust-b7410e?style=flat-square&logo=rust">
  <img alt="macOS · Windows · Linux · FreeBSD · Web" src="https://img.shields.io/badge/macOS%20%C2%B7%20Windows%20%C2%B7%20Linux%20%C2%B7%20FreeBSD%20%C2%B7%20Web-nativo-26282e?style=flat-square">
  <img alt="Licença: MIT OR Apache-2.0" src="https://img.shields.io/badge/licen%C3%A7a-MIT%20%2F%20Apache--2.0-3a3a3a?style=flat-square">
  <img alt="Status: alpha inicial" src="https://img.shields.io/badge/status-alpha%20inicial-d69e2e?style=flat-square">
</p>

<p align="center">
  <a href="https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest"><b>Baixar Decode Launcher</b></a> ·
  <a href="https://decode-open-source-hub.vercel.app/">Decode Hub</a>
</p>

> [!NOTE]
> **A Decode é uma comunidade de criadores, artistas e desenvolvedores.** Pintores, fotógrafos,
> cineastas, ilustradores, designers, animadores, entusiastas e qualquer pessoa apaixonada por criação.
> Se você cria, você faz parte.

<p align="center">
  <a href="#o-que-ele-faz">O que ele faz</a> ·
  <a href="#recursos">Recursos</a> ·
  <a href="#downloads">Downloads</a> ·
  <a href="#compilar-a-partir-do-código-fonte">Compilar do código-fonte</a> ·
  <a href="#a-suíte-de-aplicativos-decode">Decode App Suite</a>
</p>

## O que ele faz

> Capturas de tela da versão oficial Decode serão adicionadas conforme novas compilações visuais forem publicadas.

Os aplicativos da Decode disponibilizam pacotes próprios para cada plataforma. O Decode Launcher poupa você de procurar em diversas páginas de lançamento: ele cataloga todos os aplicativos da suíte, identifica quais você já possui instalados e em quais versões, baixa a versão adequada para seu sistema operacional e arquitetura de processador, e notifica quando uma nova atualização for lançada. Trata-se de um aplicativo nativo e veloz que pode permanecer na sua barra de menus ou na bandeja do sistema.

## Recursos

<table>
  <tr>
    <td width="33%" valign="top">
      <h3>📦 Instalação em um clique</h3>
      Seleciona o download correto para seu sistema e processador (DMG, MSI, AppImage, .deb, .rpm e outros), valida a integridade com os hashes SHA-256 oficiais da release e executa a instalação.
    </td>
    <td width="33%" valign="top">
      <h3>🔄 Mantenha-se atualizado</h3>
      Verifica lançamentos e atualiza os aplicativos instalados. Uma notificação avisa sempre que houver novidades prontas para instalar.
    </td>
    <td width="33%" valign="top">
      <h3>🧭 Sempre à mão</h3>
      Abre qualquer aplicativo Decode a partir de uma única janela ou pelo ícone da bandeja. Interface nativa em egui, sem Electron, sem wrappers pesados.
    </td>
  </tr>
</table>

A versão web apresenta o mesmo catálogo diretamente no navegador, indicando o download mais recente para cada aplicativo.

## Idiomas da interface

A interface possui suporte para Português do Brasil (Português (Brasil)), Inglês (English), Tcheco (Čeština), Francês (Français), Alemão (Deutsch), Húngaro (Magyar), Japonês (日本語), Polonês (Polski), Russo (Русский), Chinês Simplificado (简体中文) e Espanhol (Español). **Automático**, a opção padrão, detecta o idioma do sistema ou navegador; **Configurações → Idioma** permite alternar a qualquer momento, preservando sua escolha entre inicializações. Localidades em português (`pt-BR`, `pt-PT`…) ativam o Português do Brasil. Para testar um idioma temporariamente sem alterar as configurações salvas, inicie o aplicativo desktop com a variável `DECODE_LAUNCHER_LOCALE=pt-BR` ou adicione `?lang=pt-BR` ao endereço na versão web.

Tipografias CJK utilizam as fontes instaladas no sistema operacional (Hiragino Sans ou PingFang no macOS, Yu Gothic ou Microsoft YaHei no Windows, Noto Sans CJK no Linux e FreeBSD). Textos sem tradução contam com fallback gracioso.

## Onde os aplicativos são instalados

O Decode Launcher instala cada aplicativo nos diretórios padrão do seu sistema operacional, utilizando pacotes oficiais para garantir compatibilidade total (e reconhece aplicativos que você já tenha instalado manualmente):

| Sistema | Localização | Método |
|---|---|---|
| macOS | `/Applications/<App>.app` | Extraído a partir do DMG oficial assinado e notarizado |
| Windows | `C:\Program Files\<App>` | Pacote MSI oficial via Windows Installer (com menu Iniciar e entradas do sistema) |
| Linux | `/usr/bin`, `/usr/share/applications` | Pacotes oficiais `.deb` (apt) ou `.rpm` (dnf, zypper) com diálogo de privilégios. Na ausência desses, Flatpak ou AppImage em `~/Applications` |
| Linux, em sandbox Flatpak do launcher | `~/.var/app/com.decode.launcher/data/decode-launcher/apps/<app>` | Arquivo tarball da release, descompactado na pasta do launcher e executado no sandbox |
| FreeBSD | `/usr/local` | Árvore oficial de arquivos com polkit (`~/.local` caso polkit não esteja disponível) |

O Decode Launcher também mantém a si mesmo atualizado: ao surgir uma nova versão, a ação **Atualizar e reiniciar** efetua o download, confere a assinatura/hash e reinstala o binário em execução de maneira transparente.

Atualizações respeitam o formato pelo qual o aplicativo foi originalmente instalado. Todos os downloads são verificados contra o hash SHA-256 antes da instalação, e um aplicativo em uso nunca é sobrescrito enquanto estiver aberto.

Registros de log são gravados em `logs/decode-launcher.log` na pasta de dados do usuário (`~/.local/share/decode-launcher` no Linux, `~/Library/Application Support/Decode Launcher` no macOS e `%LOCALAPPDATA%\Decode Launcher` no Windows).

## 📥 Downloads Oficiais do Decode Launcher (release mais recente)

<p align="center">
  <a href="https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest/download/decode-launcher.exe">
    <img src="https://img.shields.io/badge/Windows%20Installer-.exe-0078D6?style=for-the-badge&logo=windows&logoColor=white" alt="Baixar Windows Installer">
  </a>
  &nbsp;
  <a href="https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest/download/decode-launcher-windows-x64.zip">
    <img src="https://img.shields.io/badge/Windows%20Portable-.zip-238636?style=for-the-badge&logo=windows&logoColor=white" alt="Baixar Windows Portable">
  </a>
  &nbsp;
  <a href="https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest/download/decode-launcher-linux-x86_64.tar.gz">
    <img src="https://img.shields.io/badge/Linux%20x86__64-.tar.gz-FCC624?style=for-the-badge&logo=linux&logoColor=black" alt="Baixar Linux .tar.gz">
  </a>
  &nbsp;
  <a href="https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest/download/decode-launcher-macos.tar.gz">
    <img src="https://img.shields.io/badge/macOS%20Universal-.tar.gz-000000?style=for-the-badge&logo=apple&logoColor=white" alt="Baixar macOS .tar.gz">
  </a>
</p>

| Sistema Operacional | Formato | Link de Download Direto | Descrição |
| :--- | :--- | :--- | :--- |
| **🪟 Windows (Instalador)** | `.exe` | [**⬇️ Baixar decode-launcher.exe**](https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest/download/decode-launcher.exe) | Instalador direto para Windows 10 e 11 x64 |
| **🪟 Windows (Portátil)** | `.zip` | [**⬇️ Baixar decode-launcher-windows-x64.zip**](https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest/download/decode-launcher-windows-x64.zip) | Arquivo portátil ZIP (extrair e rodar sem instalar) |
| **🐧 Linux (x86_64)** | `.tar.gz` | [**⬇️ Baixar decode-launcher-linux-x86_64.tar.gz**](https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest/download/decode-launcher-linux-x86_64.tar.gz) | Binário executável independente com ícones e atalhos |
| **🍎 macOS** | `.tar.gz` | [**⬇️ Baixar decode-launcher-macos.tar.gz**](https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest/download/decode-launcher-macos.tar.gz) | Pacote universal macOS |

> 📌 **Ver todas as releases e códigos-fonte:** [GitHub Releases](https://github.com/Kaiqueaurelio/decode-open-source-hub/releases)

---

## Downloads

> [!IMPORTANT]
> **Formatos da release atual:** `.exe` e `.zip` portátil (Windows x64), `.AppImage` e `.tar.gz` (Linux x86_64)
> e `.tar.gz` (macOS). As tabelas abaixo descrevem os formatos de paridade planejados (MSI, DMG, .deb, .rpm,
> Flatpak, FreeBSD, web) — eles ainda **não** estão na release mais recente. Confira sempre os arquivos
> publicados na página da release antes de baixar.

Baixe a versão correspondente ao seu sistema a partir da [última versão (latest release)](https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest) ou navegue por [todas as releases](https://github.com/Kaiqueaurelio/decode-open-source-hub/releases). Cada publicação fornece um arquivo `SHA256SUMS.txt` para conferência de integridade.

**Windows** (10 e 11)

| Arquivo | Descrição |
|---|---|
| `decode-launcher-<ver>-windows-x64.msi` | Instalador para PCs modernos (Intel e AMD 64 bits). Instalação por usuário, sem necessidade de privilégios de administrador |
| `decode-launcher-<ver>-windows-arm64.msi` | Instalador para Windows em arquitetura Arm (Snapdragon e dispositivos compatíveis) |
| `decode-launcher-<ver>-windows-x86.msi` | Instalador para ambientes Windows 32 bits |
| `decode-launcher-<ver>-windows-{x64,arm64,x86}-portable.zip` | Versão portátil sem instalação: descompacte e execute `decode-launcher.exe`. Configurações salvas localmente na pasta |

**macOS** (11 Big Sur ou superior)

| Arquivo | Descrição |
|---|---|
| `decode-launcher-<ver>-macos-universal.dmg` | Aplicativo universal para Apple Silicon (M1/M2/M3/M4) e processadores Intel. Basta arrastar para a pasta Aplicativos |

**Linux** (x86_64 e aarch64; glibc 2.35 ou mais recente, ex.: Ubuntu 22.04+, Debian 12+, Fedora 36+)

| Arquivo | Descrição |
|---|---|
| `decode-launcher-<ver>-linux-{x86_64,aarch64}.AppImage` | Executável independente que roda em praticamente qualquer distribuição; basta dar permissão de execução (`chmod +x`) e abrir |
| `decode-launcher-<ver>-linux-{x86_64,aarch64}.deb` | Debian, Ubuntu, Linux Mint, Pop!_OS: `sudo apt install ./decode-launcher-…deb` |
| `decode-launcher-<ver>-linux-{x86_64,aarch64}.rpm` | Fedora, openSUSE, RHEL: `sudo dnf install ./decode-launcher-…rpm` |
| `decode-launcher-<ver>-linux-{x86_64,aarch64}.flatpak` | Pacote Flatpak pronto: `flatpak install --user decode-launcher-…flatpak` |
| `decode-launcher-<ver>-linux-{x86_64,aarch64}.tar.gz` | Árvore binária descompactável (`bin/`, `share/`) para outros sistemas e automações |

Compilações para RISC-V (riscv64) são fornecidas como `decode-launcher-<ver>-linux-riscv64.{deb,rpm,tar.gz}`.

O ícone da área de notificação utiliza o padrão StatusNotifierItem (KDE, Xfce, Cinnamon; no GNOME instale a extensão AppIndicator).

**FreeBSD** (14, x86_64)

| Arquivo | Descrição |
|---|---|
| `decode-launcher-<ver>-freebsd-x86_64.tar.gz` | Estrutura organizada para instalação em `/usr/local` |

```sh
pkg install libxkbcommon wayland libX11 libXcursor libXrandr libXi libxcb mesa-libs vulkan-loader fontconfig freetype2
tar -xzf decode-launcher-<ver>-freebsd-x86_64.tar.gz --strip-components 1 -C /usr/local
decode-launcher
```

**Web (WebAssembly)**

| Arquivo | Descrição |
|---|---|
| `decode-launcher-web-<ver>.zip` | Catálogo em formato de site estático para hospedagem em qualquer servidor; consulte [`packaging/web/README.md`](packaging/web/README.md) |

## Compilar a partir do código-fonte

Requer uma versão estável recente do Rust (1.90 ou superior). No Linux, instale os pacotes de cabeçalho do sistema de janelas:
```sh
sudo apt install libxkbcommon-dev libwayland-dev libx11-dev libxrandr-dev libxi-dev libgl1-mesa-dev
```

Para clonar e compilar:
```sh
git clone https://github.com/Kaiqueaurelio/decode-open-source-hub.git
cd decode-open-source-hub/launcher
cargo run --release -p decode-launcher   # executa a aplicação desktop
cargo xtask ci                           # formatação, clippy, testes e verificação wasm
```

A versão WebAssembly compila utilizando [trunk](https://trunk-rs.github.io/trunk/):
```sh
rustup target add wasm32-unknown-unknown
cd apps/decode-launcher-web && trunk serve
```

### Nix (experimental)

O arquivo `flake.nix` fornece um ambiente de desenvolvimento (`nix develop`) e pacote:
```sh
nix run github:Kaiqueaurelio/decode-open-source-hub#launcher
```

### Instalação de compilações próprias

Para instalar e atualizar os aplicativos a partir de repositórios clonados localmente na sua máquina em vez do GitHub, utilize as ferramentas de espelhamento local do xtask:

```sh
cargo xtask local sync      # sincroniza e empacota cada aplicativo para ../local-mirror
cargo xtask local serve     # serve as compilações e feed de releases em http://127.0.0.1:8787/
DECODE_LAUNCHER_DOWNLOAD_BASE=http://127.0.0.1:8787/ cargo run --release -p decode-launcher --features local-mirror
```

Instruções para novos contribuidores e agentes de IA estão descritas em [`AGENTS.md`](AGENTS.md). Scripts de empacotamento ficam em [`packaging/`](packaging/).

> [!IMPORTANT]
> **Status:** O Decode Launcher está em fase alpha inicial. Caso encontre comportamentos inesperados, por favor abra uma issue no repositório oficial (informando seu sistema operacional, o aplicativo que tentava instalar e o arquivo de log do launcher).

## A Suíte de Aplicativos Decode

O Decode Launcher gerencia a **Decode App Suite**: ferramentas criativas livres e de código aberto, desenvolvidas em Rust com alto desempenho e autonomia:

| | Aplicativo | Finalidade | Código-fonte | Saiba mais |
|:-:|---|---|---|---|
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-photo.png" alt="" width="32" height="32"> | **DecodePhoto** | Edição de imagens: camadas, máscaras, texto e suporte real a PSD | [GitHub](https://github.com/Kaiqueaurelio/decode-open-source-hub/tree/main/apps/decode-photo) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-photo) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-vector.png" alt="" width="32" height="32"> | **DecodeVector** | Ilustração vetorial profissional | [GitHub](https://github.com/Kaiqueaurelio/decode-open-source-hub/tree/main/apps/decode-vector) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-vector) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-film.png" alt="" width="32" height="32"> | **DecodeFilm** | Edição de vídeo, pós-produção, cor e áudio | [GitHub](https://github.com/Kaiqueaurelio/decode-open-source-hub/tree/main/apps/decode-film) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-film) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-light.png" alt="" width="32" height="32"> | **DecodeLight** | Revelação RAW e catálogo de fotografias | [GitHub](https://github.com/Kaiqueaurelio/decode-open-source-hub/tree/main/apps/decode-light) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-light) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-pdf.png" alt="" width="32" height="32"> | **DecodePdf** | Leitura, anotação, organização e segurança em PDFs | [GitHub](https://github.com/Kaiqueaurelio/decode-open-source-hub/tree/main/apps/decode-pdf) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-pdf) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-effect.png" alt="" width="32" height="32"> | **DecodeEffect** | Motion graphics e efeitos visuais | [GitHub](https://github.com/Kaiqueaurelio/decode-open-source-hub/tree/main/apps/decode-effect) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-effect) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-design.png" alt="" width="32" height="32"> | **DecodeDesign** | Diagramação, editoração de páginas e publicação | [GitHub](https://github.com/Kaiqueaurelio/decode-open-source-hub/tree/main/apps/decode-design) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-design) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-fig.png" alt="" width="32" height="32"> | **DecodeFig** | Design de interfaces de usuário e prototipagem interativa | [GitHub](https://github.com/Kaiqueaurelio/decode-open-source-hub/tree/main/apps/decode-fig) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-fig) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-word.png" alt="" width="32" height="32"> | **DecodeWord** | Processamento de texto e formatação de documentos | [GitHub](https://github.com/Kaiqueaurelio/decode-open-source-hub/tree/main/apps/decode-word) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-word) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-sound.png" alt="" width="32" height="32"> | **DecodeSound** | Gravação, mixagem e edição de áudio multipista | [GitHub](https://github.com/Kaiqueaurelio/decode-open-source-hub/tree/main/apps/decode-sound) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-sound) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-deck.png" alt="" width="32" height="32"> | **DecodeDeck** | Apresentações e slides visuais | [GitHub](https://github.com/Kaiqueaurelio/decode-open-source-hub/tree/main/apps/decode-deck) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-deck) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-cad.png" alt="" width="32" height="32"> | **DecodeCAD** | Projeto e desenho técnico assistido por computador (CAD) | [GitHub](https://github.com/Kaiqueaurelio/decodecad) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-cad) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-grid.png" alt="" width="32" height="32"> | **DecodeGrid** | Planilhas eletrônicas e processamento de dados | [GitHub](https://github.com/Kaiqueaurelio/decode-open-source-hub/tree/main/apps/decode-grid) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-grid) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-ani.svg" alt="" width="32" height="32"> | **Decode Ani** | Animação vetorial 2D — pacotes portáteis nas releases do repositório próprio; ainda não instala pelo Launcher | [GitHub](https://github.com/Kaiqueaurelio/decode-ani) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-ani) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-texture.svg" alt="" width="32" height="32"> | **Decode Texture** | Pintura de textura 3D — pacotes portáteis nas releases do repositório próprio; ainda não instala pelo Launcher | [GitHub](https://github.com/Kaiqueaurelio/decode-texture) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-texture) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-material.svg" alt="" width="32" height="32"> | **Decode Material** | Materiais procedurais — pacotes portáteis nas releases do repositório próprio; ainda não instala pelo Launcher | [GitHub](https://github.com/Kaiqueaurelio/decode-material) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-material) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-anything.svg" alt="" width="32" height="32"> | **Decode Anything** | Exploração e criação de software — pacotes portáteis nas releases do repositório próprio; ainda não instala pelo Launcher | [GitHub](https://github.com/Kaiqueaurelio/decode-anything) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-anything) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-loop.svg" alt="" width="32" height="32"> | **Decode Loop** | Produção musical — pacotes portáteis nas releases do repositório próprio; ainda não instala pelo Launcher | [GitHub](https://github.com/Kaiqueaurelio/decode-loop) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-loop) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-stencil.svg" alt="" width="32" height="32"> | **Decode Stencil** | Preparação de corte — pacotes portáteis nas releases do repositório próprio; ainda não instala pelo Launcher | [GitHub](https://github.com/Kaiqueaurelio/decode-stencil) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-stencil) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-font.svg" alt="" width="32" height="32"> | **Decode Font** | Gerenciador de fontes — pacotes portáteis nas releases do repositório próprio; ainda não instala pelo Launcher | [GitHub](https://github.com/Kaiqueaurelio/decode-font) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-font) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-craft.png" alt="" width="32" height="32"> | **DecodeCraft** | Estúdio de IA generativa — somente código-fonte por enquanto | [GitHub](https://github.com/Kaiqueaurelio/decode-open-source-hub/tree/main/apps/decode-craft) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-craft) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-craftx.png" alt="" width="32" height="32"> | **DecodeCraftX** | Plataforma multimodal de IA — somente código-fonte por enquanto | [GitHub](https://github.com/Kaiqueaurelio/decode-open-source-hub/tree/main/apps/decode-craftx) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-craftx) |
| <img src="https://raw.githubusercontent.com/Kaiqueaurelio/decode-open-source-hub/main/assets/app-icons/decode-clip.png" alt="" width="32" height="32"> | **DecodeClip** | Vídeo e IA — somente código-fonte por enquanto | [GitHub](https://github.com/Kaiqueaurelio/decode-open-source-hub/tree/main/apps/decode-clip) | [Site](https://decode-open-source-hub.vercel.app/#card-decode-clip) |

<br>

<h3 align="center">Comunidade Decode</h3>

<p align="center">
  Acompanhe o desenvolvimento e colabore com a comunidade de criadores, artistas e desenvolvedores da Decode.
  Compartilhe o que está produzindo, solicite recursos ou reporte melhorias em nosso repositório oficial.
</p>

<p align="center">
  <a href="https://decode-open-source-hub.vercel.app/"><b>Decode Hub Web</b></a> ·
  <a href="https://github.com/Kaiqueaurelio/decode-open-source-hub/tree/main/launcher"><b>Código do Decode Launcher</b></a>
</p>

---

## Agradecimentos

A comunidade desenvolveu soluções para o ecossistema antes de nós, e o Decode Launcher aprendeu muito com elas. Agradecemos aos seus autores:

| Projeto | Autor | Contribuição e aprendizado |
|---|---|---|
| Decode Suite Updater (repositório não encontrado em 23/12/2026) | [@Lyraedan](https://github.com/Lyraedan) | Detecção de aplicativos instalados ou removidos externamente via varredura em segundo plano, suporte a Arch/AUR via pacman e seletor por sistema operacional |
| [craftcenter](https://github.com/avokadosauce/craftcenter) | [@avokadosauce](https://github.com/avokadosauce) | Descoberta da versão mais recente sem gastar cota da API (redirecionamento de `releases/latest` + `SHA256SUMS.txt`) e validação de arquivos |
| [CRAFTSPACE](https://github.com/emircesur/CRAFTSPACE) | [@emircesur](https://github.com/emircesur) | Reconhecimento de aplicativos preexistentes, fallback elegante para limite de taxa do GitHub e notificações de atualização |
| [GetCraft](https://github.com/mbirnbach/getcraft) | [@mbirnbach](https://github.com/mbirnbach) | Seleção do binário exato por SO e arquitetura, detecção de pacotes no Windows Installer e macOS, launcher nativo em Rust/egui |
| [CraftHub](https://github.com/CraftHubLauncher/CraftHub) | [CraftHubLauncher](https://github.com/CraftHubLauncher) | Verificações estritas de integridade de downloads, mensagens claras de cota e proteção contra substituição de aplicativo em execução |
| [artcraft-suite](https://github.com/erikerikerik/artcraft-suite) | [@erikerikerik](https://github.com/erikerikerik) | Verificação de releases com cache ETag e recuperação limpa contra interrupções de download |
| [Decode Apps Launcher & Installer](https://github.com/ZifuM/Craft-apps-launcher-installer) | [@ZifuM](https://github.com/ZifuM) | Fallbacks de páginas de release e inicialização limpa de AppImages |
| Decode Launcher (repositório não encontrado em 23/12/2026) | [@EricVogt93](https://github.com/EricVogt93) | Integração de AppImages ao desktop e mecanismo seguro de auto-atualização |
| LandingCraft (repositório não encontrado em 23/12/2026) | [@rallegretti](https://github.com/rallegretti) | Interação direta com o Windows Installer e oferta de versões estáveis |
| [Decode Apps Manager](https://github.com/CryptoKey98/craft-apps-manager) | [@CryptoKey98](https://github.com/CryptoKey98) | Verificações periódicas agendadas em segundo plano e opções por aplicativo |
| [Decode Hub Launcher](https://github.com/tinyplayerss/artcraft-hub-launcher) | [@tinyplayerss](https://github.com/tinyplayerss) | Central visual única e acolhedora para toda a suíte |
| [CraftHub](https://github.com/MegaTheLEGEND/CraftHub) | [@MegaTheLEGEND](https://github.com/MegaTheLEGEND) | Execução de compilações web dos aplicativos a partir de servidor local |

## Licença e créditos

O Decode Launcher possui licença dupla sob [MIT](LICENSE-MIT) ou [Apache-2.0](LICENSE-APACHE), à sua escolha.
Copyright (c) 2026 Decode Team e colaboradores do Decode Launcher. Os avisos legais obrigatórios estão preservados em [NOTICE](NOTICE).

Fontes, ícones e ativos empacotados mantêm suas licenças de código aberto correspondentes; cada um está devidamente catalogado com autor, fonte e licença em [ATTRIBUTION.md](ATTRIBUTION.md).

Os ícones dos aplicativos (`assets/app-icons/`) são os ícones originais de cada software, incluídos a partir de seus respectivos repositórios e sob as licenças dos projetos correspondentes (MIT OR Apache-2.0).

Os ativos de marca e identidade visual Decode estão protegidos sob suas diretrizes em [`docs/brand/`](docs/brand/).

<p align="center">
  <a href="https://decode-open-source-hub.vercel.app/"><img alt="Decode" src="docs/brand/decode-mark.svg" width="28"></a><br>
  <sub>Desenvolvido pela equipe e comunidade <a href="https://decode-open-source-hub.vercel.app/">Decode</a>.</sub>
</p>
