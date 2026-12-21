# Arquitetura

Jogo estático de página única, sem servidor e sem rede em tempo de uso.

- `src/core/casos.ts`: os 18 casos, a fonte com data e validade, a
  validação dos casos e o frescor. Regra de negócio pura.
- `src/core/jogo.ts`: motor da partida, embaralhar determinístico,
  responder, avançar, placar, veredito e busca. Sem DOM.
- `src/core/historico.ts`: histórico local validado, com limite e
  serialização segura.
- `src/ui/dom.ts`: ajudantes de DOM sem innerHTML.
- `src/ui/app.ts`: interface, abas, fases e teclado. Abaixo de 800
  linhas, sem monolito.
- `src/index.css`: tokens e identidade de ata de plenário.
- `tests/visual-regression.mjs`: gate visual conjunto.
- `scripts/`: console, performance, frescor, mutação, teclado, formato
  e links.

Fluxo: o HTML nasce no estado carregando com aria-busy, o módulo monta
a interface, a partida vive em memória e só o placar final de sessão
curta ou completa vai para o armazenamento local validado.
