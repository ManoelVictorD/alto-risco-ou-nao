# Dicionário de dados (ESP-06)

## Casos de treino (`src/core/casos.ts`)

18 casos, 6 por categoria, exemplos didáticos montados pela lógica da
fonte (ITS-Rio via Mobile Time, 19/12/2026), nunca a lista oficial
das 16 hipóteses de alto risco.

| Campo | Tipo | Significado |
|---|---|---|
| `id` | texto kebab-case | Identificador estável do caso |
| `area` | texto | Área do uso, como Consumo ou Crédito |
| `titulo` | texto | Nome curto da ficha |
| `cenario` | texto | Descrição do uso em linguagem simples |
| `categoria` | `proibido`, `alto-risco` ou `uso-comum` | Gabarito da classificação |
| `porque` | texto | Motivo da categoria, sem juridiquês |
| `oQuePediria` | texto | O que a regra pediria desse uso |
| `perguntaChave` | texto | Pergunta para decidir o próximo caso sozinho |

Fonte com nome, data, atualização e validade em `FONTE` no mesmo
arquivo; o frescor reprova o CI quando a validade vence
(19/06/2027), para o jogo nunca ensinar regra velha em silêncio.

## Histórico local (`src/core/historico.ts`)

Só no navegador, chave `alto-risco-ou-nao:historico:v1`, no máximo 20
registros, apagável pela interface. Nenhum dado sai do aparelho.

| Campo | Tipo | Significado |
|---|---|---|
| `data` | texto ISO | Quando a sessão terminou |
| `nivel` | texto até 40 caracteres | Sessão curta, completa ou treino livre |
| `acertos` | inteiro | Carimbos certos da sessão |
| `total` | inteiro de 1 a 100 | Casos jogados na sessão |
| `percentual` | inteiro de 0 a 100 | Acerto percentual da sessão |

Leitura valida campo a campo: registro adulterado ou antigo é
descartado com aviso, nunca quebra a tela nem entra no placar.
