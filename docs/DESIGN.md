# Design: ata de plenário com carimbos

## Identidade

O jogo é uma ata de classificação: papel pautado de ata, faixa de
plenário em bordô, selo inclinado avisando que ainda não é lei, ficha do
caso à esquerda e três carimbos de borda dupla à direita, cada um com a
cor da sua categoria e leve rotação, como carimbo batido à mão. Placar
em faixa escura de ata, com progresso. Nada de card genérico, nada de
paleta Armadaine, nada de arquétipo de caixa de mensagens dos jogos
vizinhos: aqui a estrutura é ficha mais carimbos, não conversa.

Tokens versionados em `src/index.css`: papel #f7f1e3, papel claro
#fffaf0, tinta #211a16, bordô #6d1220, proibido #a31621, alto risco
#92400e, uso comum #166534, foco #1e3a5f. Tipografia auto-hospedada só
com subset latino: Libre Franklin variável nos títulos e carimbos,
Public Sans variável no texto, ambas de licença livre OFL via
Fontsource, conferidas no pacote instalado.

## Referências criativas obrigatórias e decisão por referência

Referência, decisão e evidência, conforme baseline A140 a A147:

| Referência | Decisão | Onde aparece |
| --- | --- | --- |
| Henry Desroches | Adaptado: hierarquia editorial forte, título grande e margem generosa | Cabeçalho da ata e ficha |
| Ines Cherif | Adaptado: cor como sistema de estado, não enfeite | Três cores dos carimbos |
| Bruno Arizio | Adotado: tipografia como protagonista | Título e carimbos em caixa alta pesada |
| Luis Bizarro | Adaptado: objeto assinatura do tema | Carimbo de borda dupla inclinado |
| David Heckhoff | Rejeitado para este tipo: imersão 3D pesada não serve a jogo de classificação rápido no celular | Orçamento de performance |
| ITom | Adaptado: microinteração com retorno imediato | Animação curta de carimbar no retorno |
| Naresh Khatri | Adaptado: grade clara e respiro entre blocos | Grade ficha e carimbos |
| Jay Perry | Rejeitado: rolagem narrativa longa; aqui a tarefa é carimbar, não rolar | Sessão curta e completa |
| GSAP ScrollTrigger | Rejeitado: sem rolagem narrativa, animação CSS basta e pesa menos | Transição dos carimbos |
| Lenis | Rejeitado: rolagem suave artificial atrapalha leitura de ficha | Rolagem nativa |
| Three.js e OGL | Rejeitados: sem cena 3D, WebGL seria peso sem função | Sem dependência gráfica |
| oil-ui, superdesign-skill, ui-craft, designtaste | Consultadas como repertório; a skill interna de auditoria de interface manda sobre as externas | Este documento e o gate visual |

Anti-referências: dashboard genérico de cards iguais, gradiente roxo de
produto de IA, caixa de mensagens de mensageiro, balcão de loja e papel
dos jogos vizinhos, paleta Armadaine fora da Armadaine.

## Stack justificada

Vite com TypeScript puro sobre o DOM, sem framework. Alternativa moderna
comparada: Astro ou Vite com React, como nos jogos vizinhos. Para esta
superfície, uma tela de jogo com três abas, o framework custaria dezenas
de KB e um arquétipo repetido, sem ganho de função. TypeScript puro com
módulos de núcleo testáveis entrega o mesmo jogo com JavaScript inicial
de cerca de 9 KB gzip, muito abaixo do orçamento de 200 KB. HTML puro
sem build foi rejeitado: sem typecheck, sem coverage e sem gate
reproduzível. Movimento só com CSS e respeito a movimento reduzido, sem
biblioteca de animação.

## Responsividade e alinhamento

Matriz de larguras de 320, 390, 430, 768, 1024, 1280, 1440 e 1920 px,
mais paisagem de celular e de tablet, executada no gate visual com
rolagem até o fim, zero rolagem horizontal, carimbo com pelo menos
44 px de altura e nenhuma ação essencial dependente de hover. Margens
pareadas pelo contêiner único de 68 rem e pela grade ficha e carimbos,
que empilha no celular sem corte. Zoom de 200% com tipografia fluida em
clamp. Sem JavaScript, a página explica o jogo e o resumo da fonte. Sem
WebGL, nada quebra, porque não há WebGL.

## Orçamento de performance de celular

Declarado e medido por `npm run perf-budget`: JavaScript inicial até
200 KB gzip, CSS até 50 KB gzip, fontes até 100 KB woff2, total do dist
até 600 KB. Medido no nascimento: JavaScript 9.260 bytes gzip, CSS
2.373 bytes gzip, fontes 56.124 bytes, total 91.646 bytes. Lighthouse
CI com minScore de performance 0,9 em `lighthouserc.json`.

## Estados

Carregando com aria-busy no HTML, início, jogando, retorno certo e
errado, pausa, fim com revisão, vazio da busca e do histórico com
próxima ação, erro do histórico ilegível com recuperação, desabilitado
nos carimbos fora da vez, hover, focus visível e active nos botões.

## Descritor de interface

`docs/interface-descritor.json` versiona o descritor para o detector de
semelhança de arquétipo contra os irmãos do lote.
