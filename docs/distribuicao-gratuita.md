# Distribuição gratuita — sequência e pré-requisitos

> Responsável: Thiago (Financeiro) · 23/12/2026 · Critério: custo zero, sem CNPJ, sem assinatura paga. Este documento é o plano executável; nenhum canal novo foi aberto nesta rodada — cada passo depende do anterior estar mantido sem esforço manual por release.

## Sequência recomendada

```
GitHub Releases (já) → winget (Launcher) → Scoop (bucket próprio)
→ Flathub (1 app piloto) → Microsoft Store (Launcher) → Homebrew (tap próprio)
```

## Canal a canal

### 1. GitHub Releases — já é o canal oficial ✅

- **Custo**: R$ 0 (até 1.000 arquivos/release, cada um < 2 GiB, sem limite de banda — documentação oficial).
- **Pré-requisitos**: nenhum além do que existe. Hub `v0.9.4` com 108 arquivos e `v0.1.0-decode` nos 7 repos separados (conferido em 23/12/2026).
- **É a fonte de todos os outros canais**: winget/Scoop/Flathub/Homebrew apontam para os arquivos daqui. O `download_count` daqui alimenta as métricas (`docs/metricas.md`).
- **Manutenção**: `SHA256SUMS` em toda release; aviso de assinatura nas notas (`docs/avisos-assinatura.md`).

### 2. winget — começar pelo Launcher

- **Custo**: R$ 0 (manifest enviado por PR ao repositório `microsoft/winget-pkgs`).
- **Pré-requisitos reais**: instalador público com **URL estável** (release do GitHub serve) + **SHA-256** do arquivo; manifest YAML com identificador, versão, instalador e hash; validação automatizada e revisão do PR. Começar pelo Launcher (um manifest), depois os apps com instalador Windows.
- **Atenção**: a cada versão nova, novo PR de atualização — automatizar a geração do manifest a partir da release antes de escalar para os 21 apps, senão vira trabalho manual por release.

### 3. Scoop — bucket próprio

- **Custo**: R$ 0.
- **Pré-requisitos reais**: repositório público no GitHub (ex.: `scoop-decode`) com manifestos JSON por app (URL da release + hash). Sem fila de revisão: controle total.
- **Público**: mais técnico. Vale como segundo canal Windows porque o custo de manutenção é o mesmo manifest do winget adaptado.

### 4. Flathub — um app piloto

- **Custo**: R$ 0 (submissão por PR, revisão voluntária — https://docs.flathub.org/docs/for-app-authors/submission).
- **Pré-requisitos reais**: manifesto Flatpak com **build a partir da fonte**, metadados AppStream (nome, descrição, screenshots, licença), 2FA ativo na conta GitHub. Um app por vez, começar pelo mais estável.
- **Atenção**: pelas regras do Flathub, um launcher puro pode ser recusado — submeter **apps**, não só o Launcher. A revisão pode pedir ajustes de permissões (sandbox); reservar tempo de idas e vindas no PR.

### 5. Microsoft Store — Launcher (resolve assinatura no Windows)

- **Custo**: registro de desenvolvedor **sem taxa** no fluxo novo (documentação da Microsoft); app gratuito não paga comissão.
- **Pré-requisitos reais**: conta de desenvolvedor + **verificação de identidade do mantenedor** (passo só dele, não delegável); empacotar o Launcher em **MSIX**; passar pela certificação da loja. O pacote MSIX é assinado pela Microsoft — quem instalar pela loja não vê o aviso do SmartScreen.
- **Não conferido**: exigências atuais de categoria/conta para este caso concreto — conferir no Partner Center antes de prometer prazo.

### 6. Homebrew — tap próprio

- **Custo**: R$ 0.
- **Pré-requisitos reais**: repositório `homebrew-decode` com fórmulas/casks apontando para as releases. Tap próprio **não exige notarização** (o aviso do Gatekeeper continua valendo — ver `docs/avisos-assinatura.md`).
- **Fora do custo zero**: o cask **oficial** do Homebrew exige app assinado/notarizado (US$ 99/ano da Apple) e notabilidade. Não perseguir agora.

## Canais complementares já existentes (R$ 0)

- **Site do catálogo** (Vercel hoje; GitHub Pages como plano B — `docs/custo-zero-e-plano-b.md`): vitrine que aponta para as releases.
- **Decode Launcher**: instala/atualiza a suíte a partir das releases; é o canal que o usuário final mais usa.
- **Divulgação**: Instagram/LinkedIn já operados, README com badges e tópicos no GitHub. Link sempre para a release oficial.

## Fora da regra (não usar agora)

Apple App Store/Mac App Store (US$ 99/ano) · qualquer loja com taxa de entrada ou comissão sobre app gratuito · CDN/hospedagem paga de instalador · domínio pago · Chocolatey (regras/custo atuais **não conferidos** — só entrar depois de conferir na fonte oficial) · AUR é viável e grátis (PKGBUILD mantido por release), mas público pequeno: entra depois do Flathub, se houver fôlego.

**Evitar**: sites de download de terceiros que republicam instalador com adware — o aviso honesto já orienta baixar só da release oficial.

## Regra de avanço

Cada canal novo só depois do anterior estar mantido **sem esforço manual por release** (manifest gerado a partir da release, hash automático). Canal aberto e abandonado desatualizado é pior que canal não aberto.
