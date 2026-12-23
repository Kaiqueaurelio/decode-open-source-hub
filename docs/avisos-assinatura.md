# Avisos de assinatura — por que o sistema avisa, e o que fazer

> Responsável: Beatriz (Financeiro) · 23/12/2026 · Textos prontos para a página de download e para as notas de release. Regra: aviso honesto **antes** do download, nunca escondido. Quando houver assinatura, trocar o texto no mesmo dia para não assustar à toa.

## Situação real da assinatura hoje

| Plataforma | Assinado/notarizado hoje? | Rota custo zero | Estado |
|---|---|---|---|
| Windows | Não — SmartScreen avisa na primeira abertura | **SignPath Foundation** (grátis para OSS elegível) ou **Microsoft Store** (registro sem taxa; a loja assina o pacote) | **Proposto** — aplicação/decisão do mantenedor (abaixo) |
| macOS | Não — Gatekeeper bloqueia a primeira abertura | **Não há rota gratuita completa**: Apple Developer Program = **US$ 99/ano** (preço oficial) | **Bloqueado por custo** — fora da regra de custo zero; manter o aviso honesto |
| Linux | Não exige certificado pago | Checksums SHA-256 publicados na release (+ GPG próprio opcional, grátis) | Fazer sempre: `SHA256SUMS` em toda release |

### Windows — detalhe das rotas (conferido em 23/12/2026)

- **SignPath Foundation — US$ 0 para projeto open source elegível** (https://signpath.org/terms.html). Condições resumidas: licença OSI sem dual-licensing comercial em todos os componentes; sem código proprietário no pacote; projeto mantido ativamente, já lançado na forma que será assinada e documentado na página de download; publicar uma "Code signing policy" na página do projeto e nas páginas de download/release com a atribuição exigida (texto exato a confirmar na página oficial ao aplicar); MFA, papéis nomeados e aprovação manual por release. O certificado sai em nome da SignPath Foundation — o editor exibido no Windows é a fundação, não "Decode Analytics". **Aceitação é discricionária**: aplicar é grátis, aprovação não é garantida.
- **Microsoft Store — registro de desenvolvedor sem taxa** no fluxo novo (documentação da Microsoft: https://learn.microsoft.com/en-us/windows/apps/publish/whats-new-company-developer). Exige conta + verificação de identidade do mantenedor (passo só dele) e empacotar MSIX. Ver `docs/distribuicao-gratuita.md`.
- **Azure Artifact Signing — não serve**: US$ 9,99/mês (pago, viola custo zero) e a elegibilidade citada não inclui o Brasil (https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/code-signing-options).
- Certificado OV/EV tradicional de CA: **não cotado** nesta rodada; só cotar se o mantenedor decidir sair da regra de custo zero.

### macOS — detalhe

- Apple Developer Program: **US$ 99 por ano de filiação** (oficial: https://developer.apple.com/programs/enroll/). É o que libera certificado Developer ID + notarização, que faz o Gatekeeper abrir o app sem aviso.
- Isenção de taxa existe só para organização sem fins lucrativos/instituição educacional/governo que cumpra requisitos — não se aplica a pessoa física.
- Conta Apple gratuita serve para testes locais, mas não substitui Developer ID/notarização para distribuir ao público.
- **Conclusão**: enquanto valer a regra de custo zero, macOS segue sem notarização e com o aviso abaixo. Revisitar só se o mantenedor decidir pagar, com o número oficial acima.

## Textos prontos (copiar para página de download e release)

### Windows (SmartScreen)

> **Por que o Windows mostra um aviso ao abrir?**
> Os aplicativos Decode são gratuitos e open source. Ainda não temos um certificado de assinatura digital pago, então o Windows SmartScreen pode mostrar "O Windows protegeu seu computador" na primeira abertura. Isso acontece com qualquer programa novo sem assinatura, não significa que o arquivo tenha vírus. Se você baixou da página oficial de releases do Decode Open Source Hub no GitHub, clique em **Mais informações → Executar assim mesmo**. Para conferir a integridade, compare o SHA-256 do arquivo com o publicado na release. Nunca baixe de sites de terceiros.

### macOS (Gatekeeper)

> **Por que o macOS bloqueia a primeira abertura?**
> Os aplicativos Decode são gratuitos e open source e ainda não são notarizados pela Apple (a notarização exige a filiação anual paga do Apple Developer Program). Na primeira abertura, o macOS pode dizer que não pode verificar o desenvolvedor. Se você baixou da página oficial de releases do Decode Open Source Hub no GitHub, abra **Ajustes do Sistema → Privacidade e Segurança** e clique em **Abrir Mesmo Assim**, ou clique com o botão direito no app e escolha **Abrir**. Confira o SHA-256 publicado na release antes de abrir.

### Linux

> Baixe o AppImage/.deb da release oficial, confira o SHA-256 publicado e, no AppImage, marque o arquivo como executável (`chmod +x`) antes de abrir. Nenhum instalador Decode pede senha de administrador para funcionar na sua pasta de usuário, salvo o pacote `.deb`, que usa o gerenciador de pacotes da sua distribuição.

## Checklist de aplicação

- [ ] Aviso do sistema correspondente visível na página de download, antes do botão/arquivo
- [ ] Mesmo aviso nas notas de cada release (Hub e 7 repos)
- [ ] `SHA256SUMS` publicado em toda release, incluindo as dos 7 repos separados
- [ ] Nenhum texto prometendo "assinado/notarizado" enquanto não for verdade
- [ ] Se SignPath/Store for aprovado: atualizar estes textos no mesmo dia e registrar a data aqui
