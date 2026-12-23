# Guia de instalação — Decode Open Source Hub

Como baixar e abrir cada app, por sistema. Se travar em alguma tela, veja
[erros comuns](erros-comuns.md); dúvidas gerais estão no [FAQ](faq.md).

> **Estágio real:** a maioria dos apps está em **alpha inicial** ou **em
> desenvolvimento**, e o Decode Launcher está em **early alpha**. Pode ter
> bug e função incompleta. Teste com uma cópia do seu arquivo antes de usar
> num trabalho real, e confira a release mais recente antes de baixar.

## O que existe para baixar (sem promessa a mais)

| Grupo | Apps | Formato do pacote | Onde |
|---|---|---|---|
| 13 originais | Photo, Vector, Film, Light, PDF, Effect, Design, Fig, Sound, Word, Deck, CAD, Grid | Windows x64: `.zip` portátil · Linux x86_64: `.tar.gz` e `.AppImage` | Releases deste hub |
| 7 novos | Ani, Texture, Material, Anything, Loop, Stencil, Font | `.tar.gz` portátil para Windows, Linux e macOS | Release do repositório de cada app |
| Decode Launcher | — | Windows: `.exe` e `.zip` portátil · Linux: `.AppImage` · macOS: `.tar.gz` | Releases deste hub |
| Só código-fonte | DecodeCraft, DecodeCraftX, DecodeClip | **Sem instalador por enquanto** | Código no monorepo |

O que **não** existe hoje: pacote macOS dos 13 originais, instalador do
Craft/CraftX/Clip, versão para celular e atualização automática garantida.
Se algum site oferecer isso em nome da Decode, não é oficial.

Catálogo: <https://decode-open-source-hub.vercel.app> ·
Releases do hub:
<https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest>

## Antes de baixar (vale para todos)

1. Abra o catálogo e ache o app.
2. Confira no card: **plataforma** (Windows/Linux/macOS) e
   **disponibilidade**. Se o app for Craft, CraftX ou Clip, não há
   instalador — é só código-fonte, para quem vai compilar.
3. Vá para a release e baixe **o arquivo do seu sistema**. Arquivo errado é
   o erro nº 1: confira o nome do arquivo antes de abrir.
4. Guarde o nome exato do arquivo baixado; se der problema, o suporte vai
   pedir esse nome.

## Caminho recomendado: Decode Launcher

- **Windows:** `decode-launcher.exe` (ou o `.zip` portátil), na release do hub.
- **Linux:** `decode-launcher-linux-x86_64.AppImage` (mesma release). No
  Linux dá para escolher uma pasta de instalação personalizada em
  Configurações; os apps novos serão instalados nessa pasta em formato
  AppImage.
- **macOS:** `decode-launcher-macos.tar.gz` (mesma release).

Aviso honesto: o Launcher está em **early alpha**. Se ele falhar, instale o
app direto pelo pacote próprio (abaixo) e registre o erro com print — não
fique travado esperando o Launcher.

## Windows

Vale para os 13 originais (`.zip`), os 7 novos (`.tar.gz`) e o Launcher
(`.exe`/`.zip`).

1. Baixe o pacote do app, só do GitHub oficial.
2. Se for arquivo compactado (`.zip` ou `.tar.gz`): extraia tudo para uma
   pasta sua (ex.: Documentos\Decode) antes de abrir. Não execute o programa
   de dentro do arquivo compactado sem extrair.
3. Abra a pasta extraída e execute o arquivo do programa (`.exe`).
4. Se aparecer “O Windows protegeu o computador” (SmartScreen): confira se o
   arquivo veio do GitHub oficial e se o nome bate; então clique em **Mais
   informações → Executar mesmo assim**. Esse aviso aparece porque o pacote
   ainda não tem assinatura digital paga. Se o antivírus bloquear com nome de
   ameaça específico, pare e mande print — não desative o antivírus.
5. Para usar de novo, abra o mesmo `.exe`. Se quiser, crie um atalho na área
   de trabalho (botão direito → Enviar para → Área de trabalho).

## Linux

Vale para os 13 originais (`.AppImage` ou `.tar.gz`), os 7 novos (`.tar.gz`)
e o Launcher (`.AppImage`).

1. Baixe o pacote do app/Launcher. Nos 13 originais, o `.AppImage` é o
   caminho mais simples (arquivo único).
2. **AppImage:** permita a execução — botão direito → Propriedades →
   Permissões → marque **Permitir execução** — ou, no terminal:
   `chmod +x nome-do-arquivo.AppImage` e depois
   `./nome-do-arquivo.AppImage`.
3. **`.tar.gz`:** extraia (`tar -xzf arquivo.tar.gz` ou pelo gerenciador de
   arquivos) e execute o programa de dentro da pasta extraída.
4. Se faltar biblioteca/dependência — inclusive erro de versão de `GLIBC` —
   copie a mensagem exata do terminal e mande para o suporte com a sua
   distro e versão. Não substitua biblioteca do sistema nem instale pacote
   aleatório de fórum sem conferir.
5. Arquitetura: os pacotes do hub são **x86_64**. Em máquina ARM (ex.:
   Raspberry Pi, notebook ARM), não há promessa de que rode.

## macOS

Vale **só** para os 7 novos (`.tar.gz`) e o Launcher (`.tar.gz`). Os 13
originais **não** têm pacote macOS no catálogo atual — não baixe o arquivo de
Windows/Linux “para testar”.

1. Baixe o pacote macOS da release do repositório do app (Ani, Texture,
   Material, Anything, Loop, Stencil, Font) ou o
   `decode-launcher-macos.tar.gz`.
2. Extraia o `.tar.gz` (dois cliques) e abra o programa extraído.
3. Se o Gatekeeper disser que não pode verificar o desenvolvedor: confira a
   origem oficial, depois **botão direito (Control+clique) no app → Abrir →
   Abrir**. Se ainda bloquear: Ajustes do Sistema → Privacidade e Segurança
   → permitir o app que acabou de ser bloqueado. Nunca desative o Gatekeeper
   inteiro por causa de um app.

## Primeiro uso (qualquer app)

1. Abra o app e espere a janela carregar por completo antes de clicar em tudo.
2. Crie um arquivo de teste pequeno, salve numa pasta que você conhece, feche
   e reabra o arquivo. Isso prova abrir/salvar sem arriscar trabalho real.
3. Só depois abra seu projeto de verdade — e mantenha cópia de segurança,
   porque alpha pode mudar comportamento entre versões.
4. Se travar: anote o que você clicou por último, tire print e feche/reabra.
   Persistindo, mande app + sistema + arquivo baixado + print pelo
   [suporte](suporte.md).

## Atualizar e desinstalar

- **Atualizar:** baixe a release mais recente do app (ou do Launcher) no
  GitHub oficial e substitua a versão anterior. Não há promessa de
  atualização automática em segundo plano.
- **Desinstalar:** os pacotes são, em geral, portáteis: feche o app e apague
  a pasta ou o arquivo dele (e o atalho, se você criou um). Seus arquivos de
  projeto ficam onde você salvou — confira a pasta antes de deletar.

## Compilar do código-fonte (só para quem programa)

DecodeCraft, DecodeCraftX e DecodeClip — e qualquer app, para quem preferir —
têm o código no monorepo
<https://github.com/Kaiqueaurelio/decode-open-source-hub> (pasta
`apps/decode-*`; o CAD canônico fica em `Kaiqueaurelio/decodecad`; os 7 novos
em repositórios próprios). Compilar exige Rust estável/Cargo e as dependências
nativas da plataforma; exemplo: `cd apps/decode-photo && cargo run --release`.
O suporte não acompanha compilação passo a passo com quem não programa —
indica o README do app e registra onde travou.
