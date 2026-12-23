# Erros comuns — Decode Open Source Hub

Formato: **sintoma → causa provável → o que fazer → quando parar e escalar**.
Sem solução mágica: os apps estão, em maioria, em alpha inicial ou em
desenvolvimento, e parte dos erros é bug nosso mesmo. Para instalar do zero,
veja o [guia de instalação](guia-instalacao.md); para registrar um problema,
veja [suporte](suporte.md).

| # | Sintoma | Causa provável | O que fazer | Parar/escalar quando |
|---|---|---|---|---|
| 1 | Windows: “O Windows protegeu o computador” (SmartScreen) | Pacote sem assinatura digital paga | Confirmar a origem (GitHub oficial) e o nome do arquivo; **Mais informações → Executar mesmo assim** | O antivírus nomeia uma ameaça específica, ou o arquivo veio de outro site: não executar; mandar print e o link de onde baixou |
| 2 | macOS: “não pode ser aberto porque o desenvolvedor não pode ser verificado” (Gatekeeper) | App sem notarização da Apple | **Control+clique no app → Abrir → Abrir**; ou Ajustes do Sistema → Privacidade e Segurança → permitir o app bloqueado | Nunca orientar desativar o Gatekeeper inteiro |
| 3 | Baixou e “não acontece nada” ao clicar | Executou dentro do `.zip`/`.tar.gz`, arquivo de outro sistema, ou download incompleto | Extrair o arquivo compactado primeiro; conferir a extensão × sistema; baixar de novo da release oficial | O arquivo some sozinho (antivírus pôs em quarentena): registrar nome/print, sem mandar desativar o antivírus |
| 4 | Linux: “Permissão negada” ao abrir o AppImage | Falta permissão de execução | `chmod +x arquivo.AppImage` e executar de novo (ou Propriedades → Permissões → Permitir execução) | O erro muda para biblioteca faltando: coletar a mensagem exata + distro/versão (erro 5) |
| 5 | Linux: erro de biblioteca, dependência ou versão de `GLIBC` ao abrir | O binário foi compilado num sistema mais novo que o seu, a distro é antiga, falta dependência, ou a arquitetura não é x86_64 | Nos 13 originais, preferir o `.AppImage`; conferir se a máquina é x86_64; mandar a saída exata do terminal + distro/versão para o suporte | Não substituir biblioteca do sistema (principalmente a glibc), não usar `sudo` aleatório nem repositório de terceiros sem validação; se for GLIBC, a correção é pacote recompilado ou sistema mais novo — registrar e aguardar |
| 6 | App abre e fecha, tela branca ou trava na abertura | Bug de alpha, driver de GPU, ou arquivo corrompido no download | Baixar de novo da release oficial; testar outro app da suíte para isolar; anotar sistema/GPU, se souber | Repetir em 2 downloads limpos: registrar como bug com print/vídeo curto, sem promessa de correção nem prazo |
| 7 | “Cadê o instalador?” do DecodeCraft, DecodeCraftX ou DecodeClip | São só código-fonte por enquanto | Explicar (FAQ, pergunta 5) e oferecer o app equivalente com instalador, se houver | Nunca mandar link de instalador de terceiro “desse app” |
| 8 | Baixou o app de Windows no Mac (ou vice-versa) | Plataforma do card não conferida | Voltar ao catálogo e baixar o pacote do sistema certo; se não houver (13 originais no macOS), dizer que não há | Não sugerir emulador/VM como “solução oficial” |
| 9 | O Launcher não instala ou não abre um app | Launcher em early alpha; caminho/pasta, rede ou release ainda não refletida | Instalar o app direto pelo pacote próprio ([guia](guia-instalacao.md)); registrar app + sistema + print do Launcher | Não afirmar que “na próxima atualização resolve” |
| 10 | Arquivo do projeto não abre, ou abre quebrado | Formato ainda instável em alpha, ou arquivo de outro programa | Testar com um arquivo de teste novo; manter backup; mandar formato/extensão e origem do arquivo | Não pedir o arquivo pessoal da pessoa sem necessidade; se pedir, só com consentimento e finalidade clara |
| 11 | Antivírus apitou genérico (“arquivo pouco baixado”, “reputação”) | Baixa reputação de binário novo, sem assinatura | Conferir origem oficial e nome do arquivo; sendo só reputação, a decisão de executar é da pessoa, informada | Qualquer detecção nomeada: parar, print, escalar — o suporte não atesta “é seguro, confia” |
| 12 | “Está lento / consumindo muito” | Alpha sem otimização, projeto grande ou GPU fraca | Testar com projeto pequeno; fechar outros apps pesados; registrar tamanho do arquivo e a máquina | Não prometer performance nem requisito mínimo que o catálogo não publica |

## Frases honestas prontas

- “Esse aviso é porque o pacote ainda não tem assinatura digital paga.
  Baixando só do GitHub oficial, o passo é este: … Se o seu antivírus apontou
  uma ameaça com nome, não execute e me mande o print.”
- “Esse app ainda está em alpha inicial, então esse erro pode ser bug nosso
  mesmo. Me passa app, sistema e print que eu registro — não consigo prometer
  prazo de correção.”
- “Para o seu sistema esse app ainda não tem pacote. Prefiro te dizer isso a
  te mandar baixar arquivo errado.”
- “Não tenho como garantir que roda na sua máquina sem testar aí; o teste
  seguro é baixar do oficial, abrir e salvar um arquivo de teste antes do
  trabalho real.”

## O que o suporte NÃO faz

Acesso remoto; mandar desativar antivírus ou Gatekeeper; indicar download de
fonte não oficial; prometer data de correção ou de função nova; dar parecer
jurídico de licença; recuperar arquivo corrompido sem backup. O roteiro
completo está em [suporte](suporte.md).
