# GUI dos 7 novos — estado e critério de aceite (23/12/2026)

## Estado conferido hoje: bloqueado aguardando a recompilação

Conferência via API pública do GitHub em 23/12/2026: os 7 repositórios
(`decode-ani`, `decode-texture`, `decode-material`, `decode-anything`,
`decode-loop`, `decode-stencil`, `decode-font`) seguem com uma única release
cada, `v0.1.0-decode`, publicada em 22/12/2026 (04:49–04:57 UTC), 3 assets
cada (Linux x86_64, Windows x64, macOS arm64, todos `.tar.gz`), sem draft,
sem prerelease e **sem `SHA256SUMS.txt`**. A recompilação em ubuntu-22.04 de
outra frente ainda não republicou release nova.

Portanto a prova de abertura de GUI pós-recompilação **não foi executada**:
não há binário novo para provar, e baixar/executar o binário atual só
repetiria a falha já registrada na auditoria de 23/12/2026
(`GLIBC_2.43 not found` nos 7 binários Linux em Ubuntu 24.04, glibc 2.39).
Nenhum binário de release foi baixado ou executado nesta frente.

## Critério de aceite (pronto para quando a release nova sair)

Para cada um dos 7 aplicativos, na release republicada:

1. **Release nova publicada** com tag/data posteriores a 22/12/2026 e os 3
   pacotes (Linux x86_64, Windows x64, macOS arm64) + `SHA256SUMS.txt`
   cobrindo os 3 arquivos.
2. **Baseline Linux**: binário sem exigência acima de `GLIBC_2.35`
   (baseline ubuntu-22.04), conferido com `objdump -T`/`strings` ou
   equivalente — registrar a maior versão de GLIBC exigida por app.
3. **Janela abre**: execução em ambiente gráfico (VM Ubuntu 24.04 serve)
   abrindo a janela principal com identidade Decode visível (título/ícone),
   com log e screenshot por app; fechar sem crash.
4. **Windows/macOS**: abertura registrada em máquina/VM da plataforma ou
   declarada explicitamente como não provada — sem afirmar o que não foi
   visto.
5. Só depois de 1–3 (e 4 onde houver máquina) o app sai de "pacote portátil
   em teste" para "instalador pronto" no catálogo/README, junto com a
   inclusão no Launcher (ver `docs/launcher-catalogo-23.md`).

## Registro por app (preencher na republicação)

| App | Release nova (tag/data) | Maior GLIBC exigida | Janela abriu (log/screenshot) | SHA256SUMS.txt |
|---|---|---|---|---|
| Decode Ani | pendente | pendente | pendente | pendente |
| Decode Texture | pendente | pendente | pendente | pendente |
| Decode Material | pendente | pendente | pendente | pendente |
| Decode Anything | pendente | pendente | pendente | pendente |
| Decode Loop | pendente | pendente | pendente | pendente |
| Decode Stencil | pendente | pendente | pendente | pendente |
| Decode Font | pendente | pendente | pendente | pendente |
