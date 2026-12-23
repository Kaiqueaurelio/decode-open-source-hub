# Licenças — resumo comercial (o que pode e o que não pode cobrar)

> Responsável: Lina (Financeiro) · 23/12/2026 · Alinhado à auditoria de identidade/licenças do Miguel (Diretoria, 23/12/2026). **Isto não é parecer jurídico** — é um resumo operacional para não vender o que a licença não permite. Em caso de dúvida real, advogado.

## Mapa de licenças da suíte (conferido)

| Parte | Licença | Observação |
|---|---|---|
| Hub/catálogo (código) | MIT (© 2026 kaique aurelio) | Textos/dados editoriais: CC BY 4.0 (`LICENSE-DATA.md`) |
| 13 apps do monorepo + Decode Launcher | MIT OR Apache-2.0 | Cada diretório tem `LICENSE-MIT`, `LICENSE-APACHE` e `NOTICE` |
| 7 apps em repos separados (Ani, Texture, Material, Anything, Loop, Stencil, Font) | MIT OR Apache-2.0 (arquivos nos repos) | ⚠️ O catálogo (`data/software.json`) declara só "Apache-2.0" — **subdeclara**; correção é da frente de catálogo (auditoria do Miguel, achado A3) |
| DecodeCraft | MIT OR Apache-2.0 | Sem instalador |
| **DecodeClip** | **AGPL-3.0** | A licença mais restritiva da suíte (copyleft forte) |
| **DecodeCraftX** | **Sem arquivo de licença localizado** | Ver abaixo: não comercializar até esclarecer |
| Marca/logo Decode | **Não licenciados** | As licenças de código não concedem a marca |

Correções de conformidade já mapeadas na auditoria do Miguel e que este resumo pressupõe (não repetir o erro em material comercial): NOTICE de 14 apps com copyright trocado (restaurar titular original, acrescentar a Decode como mantenedora — nunca substituir), marcas `artcraft-*` ainda embarcadas em 15 apps, e o guia de download que afirma "todos MIT OR Apache-2.0" (**errado** para Clip, CraftX e na forma para os 7) — não usar esse guia comercialmente até corrigir.

## O que PODE cobrar

MIT, Apache-2.0 e AGPL **permitem uso comercial e cobrança**. O que elas não permitem é fechar código alheio nem remover avisos. A Decode pode cobrar por:

1. **Serviço em volta do app gratuito**: instalação e configuração para um cliente, treinamento, suporte, personalização (ex.: identidade do cliente num fork), migração de arquivos, consultoria de fluxo.
2. **Suporte/pacote de manutenção** para empresas que usam a suíte — cobra-se o serviço, não a licença do app.
3. **Instalação assistida** (levar, instalar, deixar funcionando) — cobra-se o trabalho.
4. **Hospedagem/operação** de uma instância para o cliente — **com atenção ao Clip (AGPL)**: oferecer o DecodeClip modificado como serviço de rede obriga disponibilizar o código-fonte correspondente aos usuários do serviço. Sem modificação e com fonte pública, a obrigação é cumprível de graça — mas precisa ser cumprida.
5. **Produtos e serviços próprios da Decode** (sites, design, personalizados) usando os apps como ferramenta interna.
6. **Doações/patrocínio** — elegibilidade/pagamento para pessoa física no Brasil **não conferidos**; verificar antes de anunciar, não prometer.

## O que NÃO pode (ou não deve) cobrar/fazer

1. **Vender exclusividade ou impedir redistribuição**: quem baixar um app MIT/Apache/AGPL pode redistribuir de graça, inclusive o instalador montado pela Decode. Preço de "licença do app" não se sustenta — cobrar pelo serviço, nunca pela permissão de uso.
2. **Remover avisos**: copyright, textos de licença e `NOTICE` (Apache) acompanham qualquer cópia/binário distribuído, pago ou não.
3. **Apache-2.0**: marcar arquivos modificados como modificados; não concede direito de usar marca/nome do projeto original — nenhum nome/logo/ícone do upstream na vitrine, instalador ou material de venda; cláusula de patentes (quem processa por patente perde a licença de patentes).
4. **MIT**: manter aviso de copyright + permissão em cópias substanciais; sem garantia ("as is") — se vender suporte, a garantia é do contrato de suporte, não do app.
5. **AGPL (Clip)**: não distribuir versão modificada fechada nem rodar versão modificada como serviço sem oferecer a fonte. Não misturar código AGPL dentro de app MIT/Apache esperando manter fechado.
6. **CC BY 4.0 (textos do catálogo)**: uso comercial permitido com atribuição, link para a licença e indicação de alterações — vale para terceiros reusando textos da Decode, e a Decode deve o mesmo ao reusar texto CC BY de alguém.
7. **Marca Decode**: terceiro pode redistribuir o código, mas não pode se passar pela Decode nem usar o logo como oficial.
8. **CraftX**: até esclarecer a licença, tratar como **não comercializável** (abaixo).

## DecodeCraftX — não comercializar até esclarecer

Não há arquivo de licença no diretório do CraftX e o catálogo diz "Ver repositório". Sem licença, o padrão do direito autoral é "todos os direitos reservados": ninguém tem permissão clara de uso, redistribuição ou venda — o que contradiz apresentá-lo como open source.

Até o mantenedor confirmar a origem do código e escolher/preservar a licença:

- ❌ Não vender, não empacotar para cliente, não prometer instalador nem suporte pago sobre o CraftX.
- ❌ Não inventar uma licença por ele.
- ✅ Se o código for próprio: MIT OR Apache-2.0 alinhado à suíte. Se derivar de terceiro: preservar licença e avisos originais.

## Checklist de atribuição por pacote distribuído

- [ ] `LICENSE-MIT` e/ou `LICENSE-APACHE` (ou `LICENSE` AGPL no Clip) dentro do pacote/instalador
- [ ] `NOTICE` com o titular original preservado e a linha da edição Decode **acrescentada** (nunca substituindo)
- [ ] `ATTRIBUTION.md`/`ASSETS.md` do app incluído ou linkado; créditos ao projeto original mantidos
- [ ] Arquivos modificados marcados (Apache) — o histórico do repo já registra as mudanças de identidade
- [ ] Nenhum nome/logo/ícone do upstream na vitrine, instalador ou material de venda
- [ ] Licença de cada app exibida no site/catálogo, com link para o arquivo de licença
