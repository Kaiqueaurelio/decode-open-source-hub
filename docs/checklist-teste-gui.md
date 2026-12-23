# Checklist de teste GUI — Decode Open Source Hub

Uso interno: rodar **antes** de afirmar que um app “funciona” num sistema.
Registrar o resultado por app × sistema × versão do pacote. Status possíveis:
✅ passou · ❌ falhou (com print/log) · ⏭️ não testado. “Não testado” é
resposta válida; inventar ✅ não é.

Enquanto este checklist não passar app a app, o texto público continua sendo:
“alpha inicial/em desenvolvimento — confira a release mais recente antes de
baixar”. Nada aqui autoriza dizer “testado em todos os sistemas”.

## Checklist base (repetir para cada app × sistema)

- [ ] Download veio da release oficial e o nome do arquivo confere com app + sistema
- [ ] Extração/instalação sem erro (`.zip`/`.tar.gz` extraído, AppImage executável)
- [ ] Primeira abertura: a janela abre, a identidade Decode está visível, sem tela branca nem travamento
- [ ] Aviso de segurança do sistema (SmartScreen/Gatekeeper) anotado, com print
- [ ] Criar um arquivo/projeto novo de teste
- [ ] Ação principal do app executada (tabela abaixo)
- [ ] Salvar numa pasta conhecida e fechar o app
- [ ] Reabrir o arquivo salvo e conferir que o conteúdo voltou igual
- [ ] Exportar no formato principal do app, se a tela oferecer (anotar o formato)
- [ ] Fechar e reabrir o app uma segunda vez, sem erro novo
- [ ] Redimensionar/maximizar a janela sem quebrar o layout nem cortar texto
- [ ] Registrar: app, sistema + versão, arquivo baixado, data, quem testou, resultado e evidência

## Ação principal por app (teste mínimo)

| App | Sistemas a testar | Ação principal do teste |
|---|---|---|
| Decode Photo | Windows, Linux | Abrir uma imagem, fazer camada/ajuste simples, salvar e reabrir |
| Decode Vector | Windows, Linux | Desenhar forma/curva, salvar e reabrir |
| Decode Film | Windows, Linux | Importar um clipe curto, pôr na timeline, salvar o projeto |
| Decode Light | Windows, Linux | Importar foto/RAW de teste, ajuste básico, reabrir o catálogo |
| Decode PDF | Windows, Linux | Abrir um PDF, anotar/organizar página, salvar uma cópia |
| Decode Effect | Windows, Linux | Criar composição simples com efeito, salvar e reabrir |
| Decode Design | Windows, Linux | Página com texto, salvar e reabrir |
| Decode Fig | Windows, Linux | Frame + elemento, salvar e reabrir |
| Decode Sound | Windows, Linux | Importar/gravar áudio curto, salvar o projeto |
| Decode Word | Windows, Linux | Documento com formatação, salvar e reabrir |
| Decode Deck | Windows, Linux | Slide com título/conteúdo, salvar e reabrir |
| Decode CAD | Windows, Linux | Desenho 2D simples com cota, salvar e reabrir |
| Decode Grid | Windows, Linux | Planilha com fórmula simples, salvar e reabrir |
| Decode Ani | Windows, Linux, macOS | Quadro/animação curta, salvar e reabrir |
| Decode Texture | Windows, Linux, macOS | Abrir modelo/textura de teste, pintar, salvar |
| Decode Material | Windows, Linux, macOS | Nó de material com prévia, salvar e reabrir |
| Decode Anything | Windows, Linux, macOS | Fluxo inicial de exploração/plano até onde a tela permitir; registrar onde para |
| Decode Loop | Windows, Linux, macOS | Beat/loop curto, salvar e reabrir |
| Decode Stencil | Windows, Linux, macOS | Abrir/preparar arquivo de teste; registrar os limites (bem no início) |
| Decode Font | Windows, Linux, macOS | Listar fontes e abrir o detalhe de uma fonte |
| Decode Launcher | Windows, Linux, macOS | Abrir, listar os apps, instalar 1 app, abrir esse app pelo Launcher; no Linux, conferir a pasta de instalação personalizada |
| DecodeCraft / DecodeCraftX / DecodeClip | — (só código-fonte) | Sem teste de instalador; se compilar, registrar comando, sistema e até onde abriu |

## Registro do resultado (modelo)

```text
App:            Sistema/versão:
Arquivo baixado (nome exato):
Data:           Quem testou:
Resultado:      ✅ passou / ❌ falhou / ⏭️ não testado
Evidência:      (print/log/vídeo)
Observações:    (aviso de segurança, erro, limite encontrado)
```

## Regra de divulgação do resultado

Só dizer “testado” citando **app + sistema + data** deste checklist. Falha
vira registro de bug (ver [erros comuns](erros-comuns.md) e
[suporte](suporte.md)), não some do relatório. Enquanto a GUI de cada app — e
o Launcher instalando/abrindo cada um — não estiver provada, nenhum texto
público afirma cobertura total nem atualização automática.
