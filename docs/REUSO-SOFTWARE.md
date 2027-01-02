# Software reaproveitado com avaliacao, ESP-12, 2027-01-02

Base: HEAD bb31f19f708b637f4f3ff6b52c231859271ed5c2.

Runtime de terceiro: apenas as fontes variaveis Libre Franklin e
Public Sans do Fontsource, auto-hospedadas, sem chamada a fonte
externa rastreavel. Desenvolvimento: Vite, Vitest, ESLint com
typescript-eslint, axe-core, jsdom, knip, pixelmatch, playwright-core
e pngjs, fixados em lockfile, com overrides de glob, minimatch e
tinypool registrados. Motor do jogo, placar e historico sao codigo
proprio testado; gerador pseudoaleatorio deterministico e pequeno e
serve a reproducao em teste, sem funcao de seguranca. Procedencia:
SBOM, Dependabot e revisao de dependencia. Conferencia: 2027-01-02.
Reavaliar se o historico virar conta sincronizada entre aparelhos.
