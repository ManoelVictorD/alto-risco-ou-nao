# Especialistas por disciplina: alto-risco-ou-nao

Vereditos conferidos na passada ESP-01 a ESP-07 de 21/12/2026, com a
numeração do ROSTER oficial (ESP-01 produto, ESP-02 arquitetura,
ESP-03 UX/UI, ESP-04 front-end, ESP-05 back-end/API, ESP-06
dados/BI, ESP-07 mobile, e assim por diante até ESP-21). A versão de
nascimento trazia os códigos fora do ROSTER; a evidência foi
preservada e redistribuída para o departamento certo nesta passada.
Amarração: árvore resultante desta passada, marcada pela tag v1.0.0
e pela release com SBOM; push novo invalida o veredito afetado.
N/A só por superfície inexistente, com o motivo na linha.

- ESP-01 Produto/requisitos: PASSA. Dor, persona, JTBD, North Star,
  métrica de guarda e critérios de aceite em `docs/PRODUTO.md`, com
  fonte nomeada e datada e aviso de que ainda não é lei.
- ESP-02 Arquitetura de software: PASSA. Núcleo puro em `src/core`
  e interface fina em `src/ui`, decisão em `docs/architecture.md`.
- ESP-03 UX/UI/design system: PASSA. Identidade de ata de
  classificação com tokens versionados em `docs/DESIGN.md`, estados
  completos e QA visual com baselines nos 3 tamanhos.
- ESP-04 Front-end: PASSA. TypeScript tipado, CSP fechada, sem
  innerHTML, console silencioso e axe sem critical ou serious.
- ESP-05 Back-end/API: N/A. Sem servidor, API ou banco: jogo
  estático 100% local, superfície inexistente.
- ESP-06 Dados/BI: PASSA. Casos com fonte, data e validade que
  reprova o CI ao vencer, dicionário em
  `docs/DICIONARIO-DE-DADOS.md` e histórico local validado.
- ESP-07 Mobile/PWA: PASSA. Responsivo na matriz de 320 a 1920 px e
  paisagens, manifest instalável com ícones PNG, maskable distinto,
  shortcut para âncora real, screenshots do diálogo de instalação e
  service worker network-first; share_target N/A justificado em
  `docs/MOBILE.md`.
- ESP-08 Desktop: N/A. Sem aplicativo desktop; a web responsiva
  cobre computador, tablet e celular.
- ESP-09 IoT/embarcado: N/A. Sem firmware nem hardware.
- ESP-10 Cloud/DevOps/SRE: PASSA. GitHub Pages com uptime horário,
  security.txt, workflows pinados por SHA com actions.lock, SLO com
  alvo numérico e orçamento de erro em `docs/SLO.md` e retorno de
  versão em `docs/ROLLBACK.md` (passada ESP-08 a ESP-14 de
  21/12/2026, 13:30). Drill de rollback exercitado em 21/12/2026
  15:40: falha injetada no artefato do Pages, detecção pelo
  health-check, retorno ao artefato anterior e RTO medido de 0,012
  segundos, dentro do alvo de 60 segundos do SLO; script
  `scripts/drill-rollback.mjs` rodando no CI (job `drill-rollback`)
  e saída real registrada em `docs/DRILL-ROLLBACK.md`.
- ESP-11 Segurança ofensiva: PASSA. Teste adversário documentado e
  DAST ZAP com `fail_action: true`, gate de alerta alto e regras
  justificadas em `.zap/rules.tsv` (21/12/2026, 13:30).
- ESP-12 Segurança defensiva/AppSec: PASSA. CSP restritiva,
  Dependabot com cooldown e auditoria bloqueante, secret scanning
  com push protection ligados no repositório.
- ESP-13 Privacidade/LGPD/governança de IA: PASSA. Sem coleta, sem
  conta, histórico local apagável, `PRIVACY.md`; o produto ensina
  governança de IA sem usar modelo algum.
- ESP-14 QA/testes: PASSA. Unidade, interface, fuzz, mutação com
  break de 100%, regressão visual com teto de diff declarado.
- ESP-15 Performance: PASSA. Orçamento de celular declarado e
  medido no CI, fontes só latinas, Lighthouse com teto.
- ESP-16 Acessibilidade: PASSA. Skip link com âncora real, teclado
  completo, foco visível, movimento reduzido e axe no gate.
- ESP-17 Código limpo/higiene: PASSA. Lint, typecheck e formato
  reais que reprovam, sem travessão em material.
- ESP-18 Documentação/DX: PASSA. README com fonte e honestidade
  sobre o limite, matriz de testes, ameaça, design e produto.
- ESP-19 Release/supply chain: PASSA. Actions por SHA com
  actions.lock, SBOM na release da tag v1.0.0, Scorecard e retorno
  de versão em `docs/ROLLBACK.md` (republicação do commit bom ou
  commit de reversão, sem reescrever a main), exercitado pelo drill
  `scripts/drill-rollback.mjs` no CI com registro em
  `docs/DRILL-ROLLBACK.md`.
- ESP-20 Observabilidade/incidente: PASSA. Uptime de Pages,
  security.txt, `INCIDENT-RESPONSE.md` na raiz e SLO numérico em
  `docs/SLO.md`: disponibilidade de 99,5% das verificações horárias
  do mês (orçamento de erro de no máximo 3 verificações), peso no
  celular dentro do teto gzip e RTO de rollback de até 60 segundos.
- ESP-21 Dados/ML/IA: N/A. Nenhum modelo, inferência ou dado de
  treino neste produto; inteligência artificial é o tema do jogo,
  não um componente dele.

## ESP-16 Acessibilidade: cores forçadas (2026-12-22)

- Veredito: PASSA. Suporte real a `@media (forced-colors: active)` em
  `src/index.css`, folha que a interface já carrega, sem redesenho e sem tocar
  na identidade fora desse modo.
- Critério: borda em `CanvasText`, fundo `Canvas`, link `LinkText`,
  botão `ButtonFace`/`ButtonText`, campo `Field`/`FieldText`, foco
  `:focus-visible` com contorno de 3px em `Highlight`, estado atual e
  selecionado com contorno `Highlight`, desabilitado em `GrayText`,
  selo/status/alerta com borda própria para nenhuma informação depender
  só de cor de fundo, e `canvas`/`svg`/`img` com
  `forced-color-adjust: auto`. Nenhum `forced-color-adjust: none`: a
  paleta escolhida pela pessoa nunca é anulada.
- Gate executável: `tests/forced-colors-esp16.test.ts` cobra a media query, o foco visível em
  `Highlight`, as cores do sistema e a ligação da folha na página, na
  suíte de testes que o CI já executa. Remover o bloco reprova o CI.
- Prova de render: Chromium headless local com emulação
  `forced-colors: active` via CDP sobre a página real do repositório,
  com `matchMedia` ativo e estilos computados conferidos; números e
  HEAD final no relatório da passada de 2026-12-22 16:30, frente B.

## Passada ESP-18 e ESP-19 de 2026-12-23

- ESP-18 Documentação e DX: PASSA nesta passada. Criado `llms.txt` na raiz com título, resumo coerente com o README e links só para arquivos existentes, conferidos um a um. Índice Diátaxis em `docs/DOCUMENTACAO.md` separando tutorial, guia de tarefa, referência e explicação sobre os documentos que existem, com modo ausente registrado quando for o caso, sem conteúdo inventado.
- ESP-19 Release e supply chain: PASSA nesta passada no recorte conferido. `SECURITY.md` ganhou tabela de versões suportadas verdadeira para a versão real do repo (1.0.0), preservado o canal de reporte já existente. CHANGELOG conferido contra essa versão. Sem docs/RELEASE.md próprio até esta data: lacuna registrada, nenhum guia inventado.

## Passada ESP-15 a ESP-21 de 2026-12-26, Alto Risco ou Não

Jogo de carimbar uso de IA, com o aviso de que ainda não é lei; a
conferência foi se a página ensina certo e se sustenta sozinha.

- ESP-15, imagem responsiva: N/A. A imagem de compartilhamento é
  metadado para rede social, não conteúdo da página, e nenhum
  elemento de imagem aparece no fluxo do jogo. Sem imagem exibida,
  srcset não se aplica.
- ESP-16, título de página: PASSA. Título único nomeia o jogo e o
  aviso de que ainda não é lei; página única, sem troca de vista.
- ESP-17, exceção capturada: PASSA com correção. A varredura achou o
  registro do service worker calado; agora o catch declara que o
  jogo carrega online sem ele. O bloco de armazenamento já
  justificava seguir utilizável sem persistir.
- ESP-18, variáveis de ambiente: PASSA com correção. `.env.example`
  novo documenta UPDATE_BASELINES dos testes visuais, o caminho do
  Chromium e as variáveis do sistema e da plataforma.
- ESP-19, revisão de dependência no PR: PASSA. Job dependency-review
  no ci.yml, só em pull request, SHA completo no actions.lock,
  reprovando severidade alta em dependência nova ou atualizada.
- ESP-20, alerta acionável: PASSA com correção. O SLO ganhou o
  critério estreito de chamado, próprio de jogo estático: fora do ar
  em verificações seguidas ou ensinando o contrário da fonte.
- ESP-21, esquema de treino e serviço: N/A. Não há modelo treinado
  nem serviço de inferência; os casos do jogo são regra e fonte
  declaradas.

## Rotacao de 2027-01-02, ESP-08 a ESP-14, praticas da A208

HEAD base: bb31f19f708b637f4f3ff6b52c231859271ed5c2. O jogo de classificacao do Marco Legal da IA foi
relido no motor de partida, no placar por categoria e no historico
local de quem joga.

- ESP-08: N/A nomeado. Jogo de navegador sem empacotamento desktop;
  nao ha sessao Electron nem download iniciado por aplicativo.
- ESP-09: N/A nomeado. Nenhum aparelho fisico faz parte do treino;
  caso, carimbo e placar vivem na pagina.
- ESP-10: PASSA. Degradacao graciosa em `docs/SLO.md`: sem
  armazenamento local, a partida segue em memoria e o historico
  aparece parcial e sinalizado, sem travar o jogo.
- ESP-11: N/A nomeado. Sem conta e sem senha; historico local nao e
  sessao autenticada e nao existe identificador para fixar.
- ESP-12: PASSA. `docs/REUSO-SOFTWARE.md` registra fontes
  auto-hospedadas do Fontsource e a pilha Vite e Vitest reaproveitada,
  com avaliacao no contexto de uso.
- ESP-13: N/A nomeado. Treino cem por cento local, sem coleta e sem
  dado pessoal de terceiro tratado por controlador.
- ESP-14: PASSA. Teste de cobertura de instrucoes sobre `veredito` e
  `placar`, inventario no cabecalho e cada faixa exercitada.
