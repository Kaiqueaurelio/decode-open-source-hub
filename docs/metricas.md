# Métricas gratuitas — downloads sem telemetria

> Responsável: Renata (Financeiro) · 23/12/2026 · Princípio: medir **sem telemetria dentro dos apps** (nada de rastreador no binário), sem ferramenta paga e sem coletar dado pessoal. Tudo abaixo é R$ 0.

## Linha de base real — 23/12/2026

Coletado em 23/12/2026 via API pública do GitHub (`download_count` de cada arquivo de release). São **downloads cumulativos de arquivos**, não usuários nem instalações: incluem downloads de teste da própria equipe (os números baixos e uniformes indicam isso) e arquivos auxiliares (`.sha256`, `SHA256SUMS`). Não apresentar como "usuários" em nenhum material.

| Repositório | Releases | Downloads cumulativos (todos os arquivos) |
|---|---|---|
| `decode-open-source-hub` | 8 (v0.8.1 → v0.9.4) | **415** |
| `decode-anything` | 1 (v0.1.0-decode) | 10 |
| `decode-ani` | 1 (v0.1.0-decode) | 8 |
| `decode-texture` | 1 (v0.1.0-decode) | 7 |
| `decode-material` | 1 (v0.1.0-decode) | 7 |
| `decode-loop` | 1 (v0.1.0-decode) | 7 |
| `decode-stencil` | 1 (v0.1.0-decode) | 7 |
| `decode-font` | 1 (v0.1.0-decode) | 7 |
| **Total Hub + 7 apps** | | **468** |

Detalhes da mesma coleta:

- Release vigente do Hub (`v0.9.4`, 108 arquivos): **82 downloads** somando todos os arquivos; os arquivos do **Launcher** nela somam **6 downloads** (proxy de adoção da suíte — ainda é linha de base, não adoção).
- Os 7 apps separados, publicados em 22/12/2026, somam **53 downloads** nos 21 pacotes (2–4 por pacote — compatível com testes internos).
- Stars/forks em 23/12/2026: **0** no Hub e nos 7 repos. Issues abertas: 1 no Hub, 0 nos 7.
- O repo canônico `decodecad` (fora do total acima) tem 12 downloads na release `v0.12.1` e 1 star — registrar separado para não misturar canais do CAD.

Leitura honesta: hoje a suíte está em fase de construção/teste interno. O valor desta tabela é ser o **ponto zero** — crescimento se mede daqui para frente, por diferença entre snapshots.

## O que medir e como (tudo grátis)

| Métrica | Fonte gratuita | Como coletar | Limite/ressalva |
|---|---|---|---|
| Downloads por app/plataforma/versão | GitHub API: `download_count` de cada arquivo de release | `GET /repos/{owner}/{repo}/releases` nos 8 repos (Hub + 7) | Contador **cumulativo** (só sobe); velocidade = diferença entre snapshots. Não é usuário único nem instalação ativa |
| Downloads do Launcher (proxy de adoção) | Mesmo `download_count`, arquivos do Launcher | Idem, separado por sistema pelo nome do arquivo | Quem instala pelo Launcher baixa app via release também — não somar os dois como "usuários" |
| Visitas e clones do repo (14 dias) | GitHub Traffic API (`/traffic/views`, `/traffic/clones`, referrers) | Token do mantenedor com acesso ao repo; snapshot semanal | GitHub só guarda **14 dias**; sem snapshot, o histórico se perde. Exige autenticação do dono |
| Stars/forks/issues | GitHub API do repo | Mesmo snapshot | Sinal de interesse, não de uso |
| Visitas ao catálogo | Analytics do plano Hobby da Vercel (cota citada por terceiro, não conferida na fonte oficial) | Painel da Vercel | Se migrar para GitHub Pages, perde-se essa métrica; o essencial (downloads) continua na API |
| Origem do tráfego | Referrers da Traffic API + UTM nos links divulgados (Instagram/LinkedIn) | UTM é só texto no link, custo zero | UTM só funciona onde houver analytics para ler; no GitHub, usar referrers |
| Saúde da distribuição | Issues de instalação/erro por app; tempo de build/fila do Actions | GitHub Issues + aba Actions | Qualitativo; revisar semanalmente |
| Conversão comercial (serviço) | Registro manual: pedidos de instalação/suporte pagos citando a suíte | Arquivo/planilha local do mantenedor | Começa do zero, declarado |

Limites da API (documentação oficial): 60 requisições/hora sem autenticação, 5.000/hora autenticado — https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api. Oito chamadas semanais cabem folgado sem token; só o Traffic exige token do mantenedor.

## Rotina proposta (~15 min/semana, grátis)

1. **Snapshot semanal** (mesmo dia/horário): coletar os 8 repos e gravar uma linha por arquivo em CSV versionado — em repositório privado de métricas ou pasta local, **não** no repo público (decisão do mantenedor onde).
2. **Diff semanal**: downloads da semana por app/sistema, variação de stars, views/clones dos últimos 14 dias, principais referrers.
3. **Relatório mensal de 1 página**: top 5 apps, plataforma dominante, Launcher × download direto, issues abertas de instalação e a pergunta comercial: "alguém pediu serviço por causa da suíte?".
4. **Sem meta inventada**: os primeiros 4 snapshots são a linha de base (este documento é o snapshot zero). Só depois definir meta.

Coleta somente-leitura (exemplo para o Hub; repetir nos 8 repos):

```bash
curl -s "https://api.github.com/repos/Kaiqueaurelio/decode-open-source-hub/releases?per_page=100" \
  | jq -r '.[] | .tag_name as $t | .assets[] | [$t, .name, .download_count] | @tsv'
```

## O que NÃO fazer

- Nada de telemetria/analytics dentro dos apps sem consentimento claro e política de privacidade — além do custo de manutenção, quebra a confiança do open source.
- Não comprar ferramenta de analytics nem "estatística de download" de terceiro: a API do GitHub entrega o essencial de graça.
- Não apresentar download como usuário/instalação em material comercial; o número honesto é "downloads de instalador na release oficial", sempre com data.
