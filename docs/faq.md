# Perguntas frequentes — Decode Open Source Hub

Respostas curtas sobre o que é a suíte, onde baixar e o que esperar dela.
Para instalar, veja o [guia de instalação](guia-instalacao.md); se algo der
errado, veja [erros comuns](erros-comuns.md); para falar com a gente, veja
[suporte](suporte.md).

> **Antes de baixar, saiba:** a maioria dos apps está em **alpha inicial** ou
> **em desenvolvimento**. Pode ter bug, função incompleta e mudança entre
> versões. Teste com uma cópia do seu arquivo antes de usar num trabalho real.

## 1. O que é o Decode Open Source Hub?

É a suíte de programas gratuitos e open source da Decode Analytics: **23 apps**
para computador (imagem, vetor, vídeo, foto/RAW, PDF, motion/VFX, diagramação,
interface, áudio, texto, apresentações, CAD, planilhas, animação 2D, textura
3D, materiais, música, corte, fontes e criação com IA) mais o **Decode
Launcher**, que ajuda a descobrir, instalar e abrir os apps.

Catálogo: <https://decode-open-source-hub.vercel.app>

## 2. É grátis mesmo? Tem pegadinha?

É grátis e de código aberto. Não tem plano pago, teste que vira cobrança nem
cadastro obrigatório para baixar. Em troca, ajuste a expectativa: a maioria
dos apps está em alpha inicial ou em desenvolvimento, então pode aparecer bug
ou função ainda incompleta.

## 3. Preciso instalar todos os 23?

Não. Baixe só o app que você quer usar. O Launcher é opcional — ele ajuda a
descobrir, instalar e abrir os apps num lugar só, mas cada app também tem
pacote próprio.

## 4. Por onde eu baixo?

Pelo catálogo (<https://decode-open-source-hub.vercel.app>), que leva à release
certa de cada app, ou direto no GitHub oficial:
<https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest>

Baixe só desses endereços. Não baixe de site de terceiros que reempacota o
programa — a gente não tem como garantir o que vem dentro desses pacotes.

## 5. Funciona no meu sistema?

Depende do app:

| Grupo | Apps | Sistemas com pacote |
|---|---|---|
| 13 originais | Photo, Vector, Film, Light, PDF, Effect, Design, Fig, Sound, Word, Deck, CAD, Grid | Windows e Linux |
| 7 novos | Ani, Texture, Material, Anything, Loop, Stencil, Font | Windows, Linux e macOS |
| Decode Launcher | — | Windows, Linux e macOS |
| Só código-fonte | DecodeCraft, DecodeCraftX, DecodeClip | Sem instalador por enquanto |

Confira a plataforma no card do app no catálogo antes de baixar. Detalhe dos
formatos de cada grupo: [guia de instalação](guia-instalacao.md).

## 6. Tem para celular (Android/iPhone)?

Não consta no catálogo. São aplicativos de computador (Windows, Linux e, em
parte da linha, macOS). Se alguém oferecer um “APK do Decode Photo” por aí,
não é oficial.

## 7. O Windows/macOS avisou que o app é de desenvolvedor não identificado. É vírus?

Esse aviso aparece porque os pacotes ainda não têm assinatura digital paga de
desenvolvedor. É comum em projeto open source pequeno e, sozinho, não prova
que seja vírus. O cuidado certo é:

1. Baixe só do GitHub oficial (pergunta 4).
2. Confira se o nome do arquivo bate com o app e o sistema que você escolheu.
3. Se o antivírus apontar uma ameaça **com nome**, não force a execução:
   tire print e mande para o [suporte](suporte.md).

O passo a passo para abrir mesmo assim está no
[guia de instalação](guia-instalacao.md) e em
[erros comuns](erros-comuns.md).

## 8. Meus arquivos vão para a nuvem? Preciso de conta?

A proposta da suíte é rodar localmente, na sua máquina, sem nuvem obrigatória
e sem conta para baixar e abrir os apps. Recursos de IA de alguns apps podem
depender de configuração própria — se a tela pedir chave ou conta e você não
souber o que é, não invente: mande print para o suporte conferir o que aquele
app realmente exige. Nunca mande sua senha para ninguém.

## 9. Posso usar no trabalho/comercialmente? Posso modificar?

O código é open source, e cada app tem a própria licença nos arquivos
`LICENSE`/`NOTICE` do repositório dele (o DecodeClip, por exemplo, é
AGPL-3.0). Uso, modificação e redistribuição seguem a licença do app
específico — leia o arquivo de licença antes de redistribuir. O suporte não
dá parecer jurídico.

## 10. Como atualizo?

Baixando a release mais recente do app (ou do Launcher) no GitHub oficial e
substituindo a versão anterior. Não há promessa de atualização automática em
segundo plano: o Launcher ainda está em **early alpha**.

## 11. Como desinstalo?

Os pacotes são, em geral, portáteis (`.zip`, `.tar.gz`, AppImage): feche o app
e apague a pasta ou o arquivo dele. Se você criou atalho ou escolheu uma pasta
de instalação personalizada no Linux, apague também o atalho. Seus arquivos de
projeto são seus — apagar o app não apaga seus documentos, mas confira a pasta
antes de deletar qualquer coisa.

## 12. Achei um bug. Para onde mando?

Mande: nome do app, sistema (Windows/Linux/macOS e versão), nome do arquivo
que você baixou, o que você fez, o que esperava e o que aconteceu, com print
da tela ou do erro. Sem isso, a gente só chuta. O canal e o roteiro estão em
[suporte](suporte.md). Não há prazo garantido de correção — é projeto open
source em alpha, mantido sem SLA.

## 13. Vocês dão suporte/telefone/aula do programa?

O atendimento ajuda com download, instalação, abertura do app e registro de
bug, dentro do que está nestes documentos. Não há suporte pago, plantão,
acesso remoto nem treinamento prometido. Se a dúvida for “como faço tal arte
no programa”, a resposta honesta é indicar o catálogo e o repositório e
registrar a sugestão — sem inventar tutorial que não existe.

## 14. Qual app eu uso para…?

- Foto/imagem → **Decode Photo** · vetor/logo → **Decode Vector** ·
  vídeo → **Decode Film** · RAW/biblioteca → **Decode Light** ·
  PDF → **Decode PDF** · motion/VFX → **Decode Effect** ·
  livro/revista → **Decode Design** · tela de app/site → **Decode Fig** ·
  áudio → **Decode Sound** · texto/documento → **Decode Word** ·
  slides → **Decode Deck** · desenho técnico → **Decode CAD** ·
  planilha → **Decode Grid**
- Animação 2D → **Decode Ani** · textura 3D → **Decode Texture** ·
  material procedural → **Decode Material** ·
  entender/recriar software → **Decode Anything** ·
  beat/música → **Decode Loop** · preparar corte → **Decode Stencil**
  (bem no início) · fontes → **Decode Font**
- Criação com IA (**DecodeCraft**, **DecodeCraftX**, **DecodeClip**) por
  enquanto é código-fonte, para quem compila.
