# Segurança

## Versões suportadas

| Versão | Suporte |
|---|---|
| 1.0.x (atual: 1.0.0) | Sim, correções de segurança |
| anteriores a 1.0.0 | Não |


Reporte vulnerabilidade pelo canal privado do GitHub:
https://github.com/ManoelVictorD/alto-risco-ou-nao/security/advisories/new

Não abra issue pública com detalhe explorável antes da correção. O
retorno inicial acontece em até 7 dias. Este é um jogo estático, sem
servidor, sem conta e sem coleta de dados: a superfície é o código do
navegador, as dependências e a cadeia de publicação.

Controles ativos: CodeQL e Semgrep, Gitleaks e TruffleHog, Trivy,
auditoria de dependências, Dependabot com quarentena, secret scanning
com push protection, actions fixadas por SHA com actions.lock, ZAP
baseline semanal e canário de detecção A49. Ver
[THREAT-MODEL.md](THREAT-MODEL.md).
