# og:image e meta tags — Ruan (#144)

Arte final em `../assets/og-banner.svg` (1200×630, SVG texto, a partir da
proposta `og-banner-proposta.svg` da auditoria, agora no azul-noite Decode
dessaturado e sem a afirmação "em Rust" — nem todos os apps são Rust).

## Trecho para a coordenadora inserir no `<head>` do `index.html`

Substituir as tags `og:*` atuais (hoje: `og:title` em inglês nomeando o
Launcher, sem `og:image`) por:

```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Decode Apps">
<meta property="og:title" content="Decode Apps — Vinte e três apps. Uma suíte.">
<meta property="og:description" content="Suíte open source de criação e produtividade, grátis — instalados pelo Decode Launcher.">
<meta property="og:url" content="https://DOMINIO-DO-SITE/">
<meta property="og:image" content="https://DOMINIO-DO-SITE/assets/og-banner.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Decode Apps — vinte e três apps, uma suíte">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Decode Apps — Vinte e três apps. Uma suíte.">
<meta name="twitter:description" content="Suíte open source de criação e produtividade, grátis — instalados pelo Decode Launcher.">
<meta name="twitter:image" content="https://DOMINIO-DO-SITE/assets/og-banner.png">
<link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
```

## Avisos para quem integrar

1. **Trocar `DOMINIO-DO-SITE`** pelo domínio público real da vitrine
   (`og:image` exige URL absoluta; não inventei domínio).
2. **Exportar o PNG**: a maioria das redes não aceita SVG em `og:image`.
   Gerar `assets/og-banner.png` (1200×630) a partir do SVG e commitar o
   PNG junto — ele não veio neste staging porque a entrega é só texto/SVG
   (push-files só aceita UTF-8).
3. A última linha troca o favicon pelo leve da Alice (#145) — só incluir
   se a substituição do favicon for aprovada junto.
4. O mesmo SVG serve de social preview do GitHub (Settings → Social
   preview, upload do PNG) e de banner de topo do README, se aprovado.
