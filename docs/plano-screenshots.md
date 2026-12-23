# Plano de screenshots — Decode Open Source Hub

Regra: **só tela real do app aberto**, com arquivo de exemplo próprio/licenciado, identidade Decode visível, sem dado pessoal, sem ícone/logo de terceiros. Hoje o catálogo tem hero só para 01–13 (`assets/apps/<craft>/hero.webp`); 14–24 estão com `hero: ""` — são a prioridade. Capturar **depois** que as releases/GUI estiverem fechadas e provadas abrindo, senão a tela pode mudar e a captura vira promessa falsa.

## Padrão de captura

- Janela maximizada, 1920×1080 (e versão 1600×1000 para card), tema padrão do app, zoom 100%.
- Cursor fora da tela, notificações fechadas, nenhum dado pessoal (nome, e-mail, caminho de pasta pessoal) visível.
- Arquivo de exemplo **aberto** — nunca tela vazia de boas-vindas como hero.
- Nomear `assets/apps/<slug>/hero.webp` + `01-<slug>-<funcao>.webp` (slug Decode, sem nome original).
- Alt text no padrão "Tela do <App> — <categoria>", só para tela que existe.
- Ordem de uso: 1) card do catálogo, 2) README do app, 3) carrossel de lançamento (`docs/posts-lancamento.md`), 4) capa/thumb do vídeo (`docs/roteiro-video-demo.md`).

## Prioridade 1 — heroes faltantes (14–24)

| App | O que capturar (função real da descrição) | Onde usar primeiro |
|---|---|---|
| Decode Launcher (24) | Lista da suíte com um app instalando/atualizando e estágio visível | Hero do site + capa do vídeo |
| DecodeCraft (14) | Geração de imagem/splat 3D com prompt e resultado lado a lado | Card 14 (hoje sem hero) |
| DecodeCraftX (15) | Interface multimodal/runtime com extensão visível | Card 15 |
| DecodeClip (16) | Vídeo longo → clipe vertical com legenda dinâmica | Card 16 + Reel |
| Decode Ani (17) | Palco + linha do tempo em camadas com interpolação | Card 17 |
| Decode Texture (18) | Viewport 3D + visão UV 2D + camadas | Card 18 |
| Decode Material (19) | Grafo de nós + prévia 3D ao vivo | Card 19 |
| Decode Anything (20) | Exploração de software com plano/verificações | Card 20 |
| Decode Loop (21) | Beat maker com padrão montado | Card 21 |
| Decode Stencil (22) | Tela atual, mesmo inicial, com aviso de alpha na legenda do uso | Card 22 |
| Decode Font (23) | Lista de fontes da suíte com prévia | Card 23 |

Observação: DecodeCraft, DecodeCraftX e DecodeClip são só código-fonte por enquanto — a captura deles só entra na vitrine quando a GUI abrir de verdade a partir do código, e a legenda do uso tem que dizer "só código-fonte". DecodeCraftX, além disso, ainda não tem arquivo de licença próprio: não divulgar como open source até isso ser definido.

## Prioridade 2 — recaptura 01–13 (só se a GUI mudou)

Recapturar apenas com tela mais nova comprovada; hero atual fica até lá. Conferir também se alguma tela atual mostra nome/logo original na UI — se mostrar, ela sai da vitrine até ser recapturada com a identidade Decode.

- Photo: camadas/PSD · Vector: Bézier · Film: timeline · Light: grade RAW
- PDF: organizar/combinar · Effect: composição · Design: página diagramada
- Fig: componentes · Sound: waveforms/MIDI · Word: documento formatado
- Deck: slide + notas · CAD: desenho com cotas/DXF · Grid: fórmulas + gráfico

## Checklist por captura (todas têm que ser "sim")

- [ ] O app abriu de verdade, nesta versão/release?
- [ ] O arquivo de exemplo é nosso ou licenciado?
- [ ] Estágio e plataforma da legenda batem com `data/software.json`?
- [ ] Nada pessoal e nenhuma marca de terceiros na tela?
- [ ] Identidade Decode visível (sem nome/logo original)?
- [ ] Alt text escrito ("Tela do <App> — <categoria>")?

Se qualquer resposta for não, a captura não entra na vitrine.
