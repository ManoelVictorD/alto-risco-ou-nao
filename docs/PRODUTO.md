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

## Árvore de oportunidade e solução (OST)

Método de Teresa Torres (Product Talk), baseline A131, registrado em
2026-12-22 na passada ESP-01. Resultado ligado à North Star já
declarada neste documento (sessões concluídas com revisão ficha a
ficha lida até o fim, só no histórico local): quem ouviu que o
substitutivo amplia o alto risco de 12 para 16 hipóteses sai do jogo
sabendo carimbar um caso novo e fazer a pergunta-chave, sem confundir
treino didático com lei em vigor.

Oportunidades do cliente, derivadas da dor documentada:

1. A conversa sobre o Marco Legal da IA chega em juridiquês e a
   pessoa não sabe onde um uso concreto cai: proibido, alto risco ou
   uso comum.
2. A lista oficial das 16 hipóteses não está reproduzida na fonte
   resumida, e fingir que está ensinaria regra inventada.
3. Sem praticar com casos, a explicação sobre direito a explicação e
   revisão humana não vira critério na hora de avaliar um sistema.

Soluções comparadas para a oportunidade principal (a primeira):

| Solução | Como atacaria | Decisão e motivo |
|---|---|---|
| Jogo de carimbo com 18 casos didáticos, porquê, o que a regra pediria e pergunta-chave em cada ficha (adotada) | Sessões de 6, 12 ou 18 casos com revisão ficha a ficha e fonte com data visível | Adotada: treina a lógica da classificação em minutos, sem apresentar o substitutivo como lei |
| Resumo em texto do substitutivo com tabela das categorias | Artigo explicando proibido, alto risco e uso comum com exemplos | Descartada como solução única: leitura passiva não prova que a pessoa classifica um caso novo sozinha |
| Classificador automático de sistema real com veredito final | Formulário que devolve a categoria oficial do sistema da pessoa | Descartada: seria parecer disfarçado sobre texto que ainda não é lei, fora de escopo declarado |

Teste de suposição antes da próxima evolução: a suposição mais
arriscada é que a revisão ficha a ficha transfere o critério para
caso não visto. Antes de adicionar casos novos, testar com uma ficha
extra fora das 18 em sessões acompanhadas. Limiar declarado como
hipótese, antes do teste: pelo menos 8 de 10 participantes carimbam
a ficha extra na categoria esperada e citam a pergunta-chave.
Abaixo disso, corrige-se a explicação das fichas antes de ampliar o
baralho.

## Classificação de Kano das funcionalidades

Método de Kano e outros (1984), baseline A158. Origem desta
classificação: hipótese registrada com evidência do README e do
código, sem amostra de usuários; nenhum coeficiente de satisfação ou
de insatisfação é afirmado, e coeficientes só entram quando houver
amostra com o par de perguntas funcional e disfuncional. Regra de
decisão: funcionalidade obrigatória incompleta reprova o lançamento;
indiferente e reversa não entram sem justificativa registrada neste
documento.

| Funcionalidade | Classe | Justificativa |
|---|---|---|
| Aviso de que ainda não é lei em toda tela, caso e texto | Obrigatória | É a métrica de guarda; sem ela o treino vira desinformação jurídica |
| Cada caso com categoria, porquê, o que a regra pediria e pergunta-chave, com fonte e data | Obrigatória | Carimbo sem porquê não ensina critério nenhum |
| Fonte com validade declarada e CI que reprova quando ela vence | Obrigatória | Ensinar regra velha depois do prazo destrói a confiança do treino |
| Sessões curta de 6, completa de 12 e treino livre de 18 casos | Desempenho | Quanto melhor o tamanho cabe no tempo da pessoa, mais sessões terminam com revisão |
| Teclado 1, 2 e 3 para carimbar, P para pausa e Enter para avançar | Desempenho | Ritmo sem mouse mantém o jogo curto e acessível |
| Histórico local validado e apagável, sem conta e sem coleta | Atrativa | Mostra evolução sem transformar treino em cadastro |
| Placar com revisão ficha a ficha no fim | Atrativa | O erro vira aula na hora, não só número |
| Veredito oficial sobre o sistema real da pessoa | Reversa | Promete o que a fonte não sustenta e o escopo proíbe; fora, sem justificativa que supere esse custo |
| Ranking público de quem joga | Indiferente | Competição não melhora o critério de classificação; fora até haver evidência de demanda |
