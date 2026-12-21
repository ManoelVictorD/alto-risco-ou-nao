# Alto Risco ou Não

Jogo de classificação em linguagem simples sobre o substitutivo do Marco
Legal da IA. A análise do ITS-Rio divulgada em 19/12/2026, noticiada pelo
Mobile Time na mesma data, aponta que o substitutivo da Câmara alterou ou
suprimiu 81% do texto do Senado, amplia os usos de alto risco de 12 para
16, separa o uso proibido, prevê direito a explicação e revisão humana e
reduz o prazo de adaptação de 24 para 12 meses, com votação prevista para
21/12/2026.

**Ainda não é lei.** Nada disso está em vigor. Este jogo é treino didático
para entender a lógica da classificação antes de a regra existir.

Jogue: https://manoelvictord.github.io/alto-risco-ou-nao/

![Ata de classificação do jogo no computador](public/screenshots/jogo-desktop.jpg)

## Como funciona

Cada ficha descreve um uso de inteligência artificial. Você carimba uma
de três classificações e lê o porquê, o que a regra pediria e a
pergunta-chave para decidir o próximo caso sozinho.

- **Proibido**: dano a direitos que salvaguarda nenhuma conserta, como
  manipular pessoa vulnerável, pontuar o cidadão ou vigiar todo mundo.
- **Alto risco**: decisão que afeta vida ou oportunidade, como crédito,
  contratação, aconselhamento psicológico e benefício social. Pede
  explicação e revisão humana.
- **Uso comum**: baixo impacto, erro visível e corrigível, com
  transparência, como recomendação de filme e legenda automática.

São 18 casos de treino, 6 por categoria, em sessão curta de 6, sessão
completa de 12 ou treino livre de 18. Teclado: 1, 2 e 3 carimbam, P
pausa, Enter avança.

## Honestidade sobre a fonte

A lista oficial das 16 hipóteses de alto risco não é reproduzida aqui,
porque a fonte resumida não a publica por inteiro. Os casos são exemplos
didáticos montados pela lógica descrita na fonte, com os temas que ela
cita: crédito, contratação, aconselhamento psicológico, vínculo social
simulado e conteúdo eleitoral. Antes de decidir sobre um sistema real,
leia o texto oficial e procure orientação jurídica. A fonte tem validade
declarada até 19/06/2027 e o CI reprova quando ela vence, para o jogo
não ensinar regra velha.

## Privacidade

100% local, sem conta e sem coleta. Nenhuma resposta sai do navegador. O
histórico de sessões fica só no armazenamento local do seu navegador e
pode ser apagado na aba Meu histórico.

## Rodando localmente

Requer Node 24 ou mais novo.

```bash
npm ci --ignore-scripts
npm run dev
```

## Verificação

```bash
npm run lint
npm run typecheck
npm run test:coverage
npm run build
npm run perf-budget
npm run check:frescor
npm run visual-check
npm run mutation
```

Coverage com threshold ratchet medido, mutação dirigida com break de
100%, gate visual com screenshot desktop, tablet e mobile, axe sem
critical ou serious, console silencioso e matriz de larguras de 320 a
1920 px. Detalhe em [docs/MATRIZ-TESTES.md](docs/MATRIZ-TESTES.md) e
[docs/DESIGN.md](docs/DESIGN.md).

## Segurança

Reporte de vulnerabilidade pelo canal privado do GitHub, ver
[SECURITY.md](SECURITY.md). Modelo de ameaças em
[THREAT-MODEL.md](THREAT-MODEL.md). Canário de detecção A49 plantado
neste repositório, nunca acesse esta URL:
https://canarytokens.com/static/images/xwp4mnzbapvlqjjp8nitlu40w/contact.php

## Licença

MIT, ver [LICENSE](LICENSE).
