# Amostra de ícones — Téo (#142) · PROPOSTO, aguardando aprovação do Kaique

Regra da casa: **amostra antes de lote**. Estas 3 peças são a amostra do
sistema único de ícones SVG flat. **Nada foi aplicado nos 24 apps** e nada
deve ser aplicado sem o Kaique aprovar a amostra.

| Amostra | Representa | Glifo |
|---|---|---|
| `decode-ani.svg` (573 B) | os 7 placeholders de letra (padrão B) | quadros sobrepostos + play |
| `decode-photo.svg` (596 B) | os 17 PNG neon com selo original (padrão A) | moldura de foto, montanha e sol |
| `decode-launcher.svg` (722 B) | o Launcher (kit completo, símbolo antigo) | grade de apps + seta de lançamento |

Sistema (detalhe em `../docs/padrao-visual.md`): SVG 128×128, `rx=28`,
fundo azul-noite dessaturado (`#22344a`/`#2e4055`), traço claro de 7,
acento dourado dessaturado `#c9a86a` uma vez por ícone, sem texto, sem
gradiente/neon/glass, sem marca de terceiro.

## Se aprovado, como o lote é feito

1. Produzir os 21 restantes no mesmo molde (7 placeholders primeiro,
   depois os 17 do padrão A removendo selo/cores originais).
2. Conferir os 24 lado a lado no mosaico em tamanho real (32 px) antes
   de fechar o lote.
3. Gerar por script, a partir de cada SVG: PNG 256/512/1024 + `.ico` +
   `.icns` (kit igual ao atual do Launcher, para os 24).
4. Atualizar o campo `icon` de `data/software.json` e o mosaico do
   `index.html` na mesma passada, com `width`/`height` nos `<img>`.
5. Remoção dos duplicados `*craft.png` só com lista aprovada à parte —
   não faz parte desta amostra.

Status: **proposto** (amostra pronta em staging; lote bloqueado por
aprovação do Kaique, como manda a regra).
