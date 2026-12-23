# Suporte — Decode Open Source Hub

Como pedir ajuda e como o atendimento responde. Antes de chamar, vale olhar o
[FAQ](faq.md), o [guia de instalação](guia-instalacao.md) e os
[erros comuns](erros-comuns.md) — a maioria das dúvidas de download e
instalação já está respondida lá.

## O que o suporte cobre (e o que não cobre)

**Cobre:** o que é cada app, qual app usar, download, instalação, abertura do
app e registro de bug.

**Não cobre:** suporte pago, plantão ou SLA (prazo garantido), acesso remoto,
treinamento/aula do programa, parecer jurídico de licença e recuperação de
arquivo corrompido sem backup. O Hub é **gratuito e open source**: ninguém
deve cobrar Pix ou qualquer pagamento por download ou suporte dele. Se
alguém cobrar em nome da Decode por isso, não pague e avise a gente.

Os apps estão, em maioria, em **alpha inicial** ou **em desenvolvimento** (e o
Launcher, em **early alpha**). Bug registrado entra na fila de verdade, mas
**sem prazo garantido de correção**.

## Canal oficial

> **A definir pelo Kaique.** Ainda não há um canal oficial de suporte do Hub
> confirmado para divulgar aqui. Até lá, o caminho público é abrir uma
> *issue* no repositório do app no GitHub — o do hub é
> <https://github.com/Kaiqueaurelio/decode-open-source-hub> e os 7 apps novos
> (Ani, Texture, Material, Anything, Loop, Stencil, Font) têm repositório
> próprio, linkado no catálogo
> (<https://decode-open-source-hub.vercel.app>) — ou falar com a Decode pelo
> canal em que você já está falando com a gente. Quando o canal oficial for
> definido, este documento é atualizado com ele; nenhum outro endereço deve
> ser divulgado como “suporte oficial” antes disso.

## O que mandar ao pedir ajuda

Sem estas informações, o atendimento só chuta. Mande:

1. **App** (ex.: Decode Photo) e **sistema** (Windows/Linux/macOS + versão).
2. **Nome exato do arquivo** que você baixou e de onde baixou.
3. **O que você fez**, o que esperava e o que aconteceu.
4. **Print** da tela ou da mensagem de erro (no Linux, a saída do terminal).

**Nunca mande:** senha, código de verificação, acesso remoto à sua máquina ou
arquivo pessoal sem necessidade. O suporte nunca pede isso. Se alguém pedir
em nome da Decode, não envie.

## Roteiro de atendimento (interno)

Escopo: dúvidas sobre o Hub. Fora do escopo: venda de serviço/produto Decode
(segue o fluxo comercial vigente, com produto/preço confirmados), assunto
pessoal, grupo e promessa de prazo/correção.

### Fluxo (toda conversa)

1. **Acolher e identificar:** “Oi! Você está falando do Decode Open Source
   Hub? Qual app e qual sistema — Windows, Linux ou macOS?”
2. **Classificar:** (a) conhecer/qual app → [FAQ](faq.md); (b)
   baixar/instalar → [guia](guia-instalacao.md); (c) erro →
   [erros comuns](erros-comuns.md); (d) bug/pedido de função → registrar;
   (e) fora de escopo → encaminhar sem inventar.
3. **Coletar o mínimo antes de responder erro:** app, sistema + versão, nome
   do arquivo baixado, print do erro e o que a pessoa fez. Sem isso, pedir —
   não chutar solução.
4. **Responder com um passo por vez** quando a pessoa estiver travada na
   tela, com o link oficial junto — sem despejar o documento inteiro.
5. **Fechar com estado claro:** resolvido / aguardando print / registrado
   como bug sem prazo / encaminhado ao Kaique. Nunca “já já corrigimos”.

### Mensagens prontas

**Primeiro contato:**
> Oi! Os programas do Decode Open Source Hub são gratuitos e open source. Me
> diz qual app você quer e se seu computador é Windows, Linux ou macOS que eu
> te mando o link certo de download:
> https://decode-open-source-hub.vercel.app

**Download certo:**
> Para o seu sistema, baixa por aqui: [link da release oficial do app].
> Confere se o nome do arquivo é do [app] para [sistema] antes de abrir, tá?
> Se aparecer algum aviso do Windows/Mac, me manda o print que eu te passo o
> próximo passo.

**Aviso de segurança:**
> Esse aviso aparece porque o pacote ainda não tem assinatura digital paga.
> Se você baixou do GitHub oficial que eu te mandei, o caminho é [Mais
> informações → Executar mesmo assim / Control+clique → Abrir]. Se o
> antivírus mostrou nome de ameaça, não abre e me manda o print.

**App sem instalador / sem pacote para o sistema:**
> Esse aí por enquanto é só código-fonte [ou: ainda não tem pacote para
> macOS], então não tem instalador para baixar. Prefiro te falar a real a te
> mandar arquivo errado. Quer que eu te indique o app mais próximo que já tem
> download para o seu sistema?

**Bug registrado:**
> Obrigado pelo print. Registrei: [app], [sistema], [arquivo], [erro]. Como o
> app está em alpha, não consigo prometer prazo de correção, mas seu registro
> entra na fila de verdade. Se sair release nova, ela aparece aqui: [release
> oficial].

**Fora de escopo / escalar ao Kaique:**
> Isso eu não consigo resolver por aqui sem te passar informação errada. Vou
> deixar registrado para o Kaique com o que você me mandou e a gente te
> responde neste mesmo canal. Não precisa pagar nada nem baixar de outro site
> enquanto isso.

**Encerramento:**
> Conseguiu abrir aí? Se travar em alguma tela, me manda o print dela que a
> gente continua do ponto exato.

### Limites do roteiro

- Não afirmar “testado no seu sistema”, “atualiza sozinho”, “suporte 24h”,
  prazo de correção ou data de função nova.
- Não pedir senha, código, acesso remoto nem arquivo pessoal sem necessidade
  e consentimento.
- Não mandar baixar de site espelho, encurtador ou “versão completa” de
  terceiro. Não gerar Pix nem cobrar pelo Hub.
- Responder no canal em que a pessoa chamou; não prometer publicação/story
  sobre o caso dela.
- Se virar venda de serviço Decode, sair deste roteiro e seguir o fluxo
  comercial vigente (produto/preço confirmados; nada inventado).
