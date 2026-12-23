# Revisão visual final — Sofia (#147)

23/12/2026, sobre a auditoria da Produção (nota 6,0/10) e o staging desta
frente (`staging/producao/`).

## Nota honesta

**Site como está publicado: 6,0/10 — não mudou.** Esta frente entregou
arquivos em staging; nada foi commitado, publicado ou aplicado no repo
(a coordenadora integra). Nota de staging não é nota do site.

**O que o staging resolve se for aplicado:** og:image/banner (não existia),
favicon de 237 KB → 428 B, padrão visual escrito (paleta, ícone, thumbnail),
amostra de ícones no sistema certo e correções de nome prontas. Isso ataca
os itens 6 e 7 da auditoria e prepara os itens 1, 2 e 5 — mas a grade
continua metade screenshot/metade bloco escuro e os ícones continuam em
dois padrões até a amostra ser aprovada e o lote aplicado. Projetar nota
futura seria inventar: a nota sobe quando estiver no ar e conferida.

**Conferido nesta revisão:** os 7 SVG do staging são XML válido, pesos
428 B–1,8 KB, paleta só azul-noite dessaturado + acento único, sem
gradiente/neon/glass/marca de terceiro, larguras de texto estimadas por
métrica de fonte dentro da caixa (capa do Launcher ajustada de 92→64 px
para caber). **Não conferido:** renderização visual dos SVG (sem
renderizador na VM), site publicado e iPhone do Kaique — a prova final é
na tela dele, depois do commit.

## Checklist para o 10

### P0 — sem isso não passa de 7
- [ ] Kaique aprovar a amostra de ícones (Téo) e aplicar o sistema flat
      nos 24, conferindo o mosaico em tamanho real
- [ ] Capas flat dos 11 cards sem hero no molde do Bruno (fim do fallback
      escuro saturado) — depende do ícone definitivo aprovado

### P1 — para 8+
- [ ] Paleta dessaturada nos cards: tirar cor viva inline dos títulos e
      números, cor por categoria no CSS
- [ ] Remover gradiente, `backdrop-filter: blur` (4 lugares) e sombra com
      glow do `styles.css`; fundo sólido e sombra neutra
- [ ] Renomear pastas/rótulos com nome original (Maya B1–B2) com
      JSON+HTML+README na mesma passada
- [ ] og:image no ar: PNG 1200×630 exportado do SVG + meta tags do Ruan
      com o domínio real; social preview do GitHub com a mesma arte
- [ ] Favicon leve da Alice substituindo o de 237 KB

### P2 — para 9–10
- [ ] Screenshot real dos 24, app a app conferido abrindo (plano da Alice)
- [ ] Heroes recomprimidos a ≤ 80 KB; logos de marca vetoriais de verdade
- [ ] `width`/`height` em todos os `<img>` (zero layout shift)
- [ ] Decisões de nome do Kaique (DecodeCraft/CraftX/Clip, exceção decodecad)
- [ ] Limpeza de duplicados só com lista aprovada
- [ ] Prova final no iPhone do Kaique: grade, mosaico, prévia de link
      compartilhado e favicon na aba

Status: revisão **feita**; itens do checklist são o que falta, com dono e
dependência nos documentos de cada agente.
