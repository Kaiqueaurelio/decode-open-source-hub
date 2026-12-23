# Custo zero e plano B de hospedagem

> Responsável: Otto (Financeiro) · Conferido em 23/12/2026 · Regra do projeto: **custo novo zero** — sem assinatura, sem cadastro que exija CNPJ. Este documento registra o que foi conferido e o plano B executável. A migração em si **não foi feita**: é decisão do mantenedor.

## Veredito

A operação atual do Decode Open Source Hub é custo zero de verdade, com dois pontos de atenção que não são fatura hoje:

1. **Termos do Vercel Hobby × marca comercial** → plano B: GitHub Pages (abaixo).
2. **Nunca** usar larger runner no GitHub Actions nem tornar repositório privado.

## O que é R$ 0 hoje (conferido)

| Item | Por que é R$ 0 | Risco / trava |
|---|---|---|
| GitHub Actions (Hub + 7 repos de apps, todos públicos) | Runners padrão (`ubuntu-*`, `windows-latest`, `macos-latest`) são gratuitos e sem cota de minutos em repositórios públicos | Larger runner cobra por minuto mesmo em repo público; repo privado entra na cota do plano Free. Trava: revisar todo PR que mexer em `.github/workflows/`; manter repos públicos |
| GitHub Releases (instaladores) | Documentação oficial: até 1.000 arquivos por release, cada um menor que 2 GiB, sem limite de tamanho total nem de banda | Não usar Git LFS para instalador (cota própria, desnecessário). Release atual do Hub (v0.9.4): 108 arquivos, ~2,1 GiB no total — folga ampla |
| Site do catálogo (Vercel Hobby) | Site 100% estático (~7 MB com assets), sem função serverless; Hobby é US$ 0 e, ao estourar cota, pausa em vez de cobrar | **Risco de termos** (abaixo). Manter estático: sem função, sem analytics pago, sem otimização de imagem via serviço |
| HTTPS | Incluído na Vercel e no GitHub Pages | — |
| Suporte | GitHub Issues, gratuito | — |
| Domínio próprio | Não há; usa `decode-open-source-hub.vercel.app` | Domínio pago = custo novo, fora da regra. Não comprar |

Fontes (conferidas em 23/12/2026): limites de Releases na documentação oficial do GitHub — https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases · Actions em repo público e cotas do Hobby via fontes de terceiros que leem a documentação oficial — https://latchkey.dev/learn/cost/is-github-actions-free e https://startupcredits.fyi/blog/is-vercel-free/

## O risco: Vercel Hobby é "pessoal / não comercial"

Os termos do plano Hobby restringem o uso a projetos pessoais e não comerciais. O catálogo divulga a suíte gratuita da Decode Analytics, que é uma marca comercial (vende design, sites e personalizados). Um catálogo de apps gratuitos sem venda direta é zona cinzenta, mas o risco existe: a Vercel pode pedir migração para o plano Pro (pago — **não contratar**, viola a regra de custo zero).

Enquanto o mantenedor não decidir, o site segue onde está. Se a Vercel pedir, ou se o mantenedor preferir eliminar o risco, executa-se o plano B.

## Plano B: GitHub Pages (passo a passo, custo zero)

O site já é estático e vive no próprio repositório público — a migração não exige reescrever nada.

1. **Conferir os limites atuais do GitHub Pages** na documentação oficial antes de migrar (não conferidos nesta rodada; pelo tamanho do site, ~7 MB, a expectativa é caber — expectativa, não dado): https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages
2. No repositório `Kaiqueaurelio/decode-open-source-hub`: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, pasta `/ (root)`. Salvar.
3. Aguardar o deploy e abrir a URL gerada (`https://kaiqueaurelio.github.io/decode-open-source-hub/`) conferindo: página inicial, catálogo (`data/software.json` carregando), ícones/heroes e links de download apontando para as releases.
4. **Conferir caminhos relativos**: o site não pode depender de redirect/header do `vercel.json` (o Pages não lê esse arquivo). Se algum link depender de redirect, trocar pelo caminho real do arquivo antes de divulgar a nova URL.
5. Atualizar os links divulgados: README do Hub, READMEs dos apps, bio/links da Decode e qualquer material que aponte para `decode-open-source-hub.vercel.app`.
6. Só depois de conferir a nova URL no ar, desativar o projeto na Vercel (ou deixar pausado como reserva — decisão do mantenedor; desativar é ação dele).
7. Registrar a troca neste documento com data.

Trade-off conhecido: no Pages perde-se o analytics do Hobby (ver `docs/metricas.md` — a métrica principal, downloads, continua vindo da API do GitHub).

## Travas permanentes de custo zero

- [ ] Nenhum cartão cadastrado no GitHub/Vercel "só por garantia" — sem forma de pagamento, estourar cota para o job, não gera fatura.
- [ ] Workflows só com runners padrão; qualquer `runs-on` diferente passa por revisão.
- [ ] Repositórios da suíte permanecem públicos.
- [ ] `retention-days` curto em artifacts de build (release é o canal de distribuição, artifact não).
- [ ] Cache de Actions enxuto por app (limite citado de 10 GB/repo; acima disso o cache antigo é despejado e o build fica lento — tempo, não dinheiro).
- [ ] Chaves de IA dos apps de IA (DecodeCraft/CraftX/Clip): **pendência de conferência** — se algum app chamar API paga com chave da Decode, isso é custo variável. Não auditado até 23/12/2026; não afirmar que é zero até conferir.

## Decisão pendente do mantenedor

Aceitar o risco dos termos do Hobby por ora **ou** executar o plano B acima. Nenhuma migração foi feita nesta rodada.
