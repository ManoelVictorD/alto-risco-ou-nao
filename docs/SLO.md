# Objetivo de nível de serviço (SLO)

Serviço: jogo estático publicado no GitHub Pages em
https://manoelvictord.github.io/alto-risco-ou-nao/, sem servidor,
sem conta e sem coleta. O compromisso é a página no ar, correta e
dentro do orçamento de peso, medido pelo que o repositório já roda.

## Indicadores e alvos

| Indicador | Como mede | Alvo |
|---|---|---|
| Disponibilidade da página | Health-check horário em `.github/workflows/uptime.yml`: HTTP 200 com o título esperado e `security.txt` respondendo 200 | 99,5% das verificações do mês aprovadas |
| Correção do conteúdo | Gate de frescor (`npm run check:frescor`) com validade declarada da fonte; vencida, o CI reprova | 100% dos deploys com fonte dentro da validade |
| Peso no celular | `scripts/perf-budget.mjs` sobre o `dist` real em gzip: JavaScript até 200 KB, CSS até 50 KB, fontes até 100 KB, total até 600 KB | 100% dos deploys dentro do teto |
| Qualidade do deploy | CI e workflow de Pages verdes no HEAD publicado, incluindo testes, axe e console silencioso | Nenhum deploy com CI vermelho |
| RTO de rollback | Drill exercitado `scripts/drill-rollback.mjs` no CI (job `drill-rollback`): falha injetada, detecção pelo health-check e republicação do artefato anterior, com registro em `docs/DRILL-ROLLBACK.md` | Mecanismo de retorno em até 60 segundos da detecção à página saudável |

## Orçamento de erro

A janela é o mês civil. Com verificação de hora em hora, um mês tem
cerca de 730 verificações; o alvo de 99,5% admite no máximo 3
verificações reprovadas no mês (cerca de 3,6 horas de indisponibilidade
detectada). Estourado o orçamento, a prioridade vira restaurar e
entender a causa antes de qualquer mudança nova de conteúdo, e a
ocorrência entra no registro de incidente (`INCIDENT-RESPONSE.md`).

## Limites honestos da medição

A sonda é horária e externa (runner do GitHub Actions): ela prova que
a página respondeu naquela hora, não mede latência de usuário real
nem cobre queda entre duas verificações. Latência de carregamento é
controlada pelo orçamento de peso acima e pelo Lighthouse no CI, não
por telemetria, porque o jogo não coleta nada de quem joga.

## Critério para chamar uma pessoa (2026-12-26)

É um jogo estático, sem conta e sem coleta, então o chamado humano é
estreito de propósito: página fora do ar em verificações seguidas, ou
conteúdo no ar ensinando o contrário do que a fonte diz sobre uso de
IA de alto risco, com correção ou rollback ao alcance. Urgência, ação
possível e impacto visível precisam aparecer juntos; impacto aqui é
jogador aprendendo carimbo errado sobre um tema que ainda nem é lei.
Falha única do health-check horário, fonte externa lenta ou peso de
página perto do teto entram na issue e esperam a fila, sem escalar
para ninguém. Mesmo alerta, mesma causa, nenhum chamado repetido.

## Modo degradado do jogo, 2027-01-02

Gatilho: armazenamento local bloqueado, historico corrompido ou
aparelho sem espaco para guardar a partida. Reducao: a partida segue
em memoria, o placar da rodada aparece completo e o historico
acumulado sai parcial e sinalizado como nao salvo. Limite aceito:
nenhum recorde inventado e nenhuma categoria reclassificada para
compensar caso perdido. Sinalizacao: aviso junto ao placar declara
que o historico nao foi gravado. Exercicio: testes de historico e de
placar vazio cobrem o caminho; volta ao completo quando o
armazenamento aceita gravar de novo. Chave rapida: apagar o historico
local reinicia limpo sem perder os casos.
