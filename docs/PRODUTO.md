# Produto: Alto Risco ou Não

Jogo de classificação em linguagem simples sobre o substitutivo do
Marco Legal da IA, com fonte ITS-Rio via Mobile Time de 19/12/2026.
Ainda não é lei: o jogo treina a lógica de separar uso proibido, alto
risco e uso comum antes de a regra existir, sem fingir que a lista
oficial das 16 hipóteses de alto risco está reproduzida aqui.

## Persona

Profissional de produto, jurídico, compliance ou gestão que ouviu que
o substitutivo amplia os usos de alto risco de 12 para 16 e quer
entender, em minutos e sem juridiquês, que tipo de uso cai em cada
caixa e o que a regra pediria de cada um.

## Produto, persona e métricas (ESP-01)

Jobs-to-be-done (JTBD): Quando o substitutivo do Marco Legal da IA
entra na pauta, quero carimbar casos concretos como proibido, alto
risco ou uso comum e ler o porquê de cada um, para chegar à conversa
real sabendo fazer a pergunta-chave certa sobre qualquer sistema.

Métrica North Star: Sessões concluídas com revisão ficha a ficha lida
até o fim, medida só no histórico local do navegador, sem telemetria
de terceiros.

Métrica de guarda: Nenhuma tela, caso ou texto apresenta o
substitutivo como lei em vigor, e nenhum dado sai do aparelho.

## Critérios de aceite

- Sessão curta de 6, completa de 12 e treino livre de 18 casos
  funcionam de ponta a ponta, com placar, revisão e pausa.
- Cada caso mostra categoria, porquê, o que a regra pediria e a
  pergunta-chave, com fonte e data visíveis.
- Acessível por teclado (1, 2 e 3 carimbam, P pausa, Enter avança),
  com foco visível e movimento reduzido respeitado.
- Histórico local validado e apagável, sem conta e sem coleta.
- Regressão coberta por teste automatizado no CI.

## Fora de escopo

Parecer jurídico, classificação oficial de sistema real e reprodução
da lista oficial das 16 hipóteses, que a fonte resumida não publica
por inteiro. Para decidir sobre um sistema real, vale o texto oficial.
