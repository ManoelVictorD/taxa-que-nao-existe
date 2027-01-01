# Matriz de testes por camada (baseline A65)

Cada camada com ferramenta real e comando, ou N/A justificado por
superfície inexistente, nunca por improbabilidade. O produto confere
os sinais da mensagem que cobra taxa para liberar encomenda, em seis
passos, sem pedir código de rastreio, CPF ou senha, 100% no aparelho.

| Camada | Ferramenta real, comando ou N/A |
|---|---|
| Unidade | Vitest, `npm test`: `tests/regras.test.js` (golpe provável, desconfie, sem sinal, já pagou com MED, passou dado, pede código), `tests/store-validators.test.js` |
| Coverage com threshold | `npm run test:coverage`, thresholds ratchet em `vitest.config.js`, nunca abaixo do medido |
| Mutação | StrykerJS, `npm run test:mutation`, `break` em `stryker.conf.json`, workflow agendado |
| Componente e estados | `tests/ui-estados.test.js` com jsdom: carregando, vazio, erro, veredito e payload como texto |
| Integração | Regras, relatório e store juntos; exportação e importação JSON com round-trip testado |
| Contrato e API | N/A, não há API; contrato interno é o esquema JSON de exportação validado na importação |
| Sistema e E2E | Build Vite e Pages; `scripts/console-check.mjs` no Chromium do primeiro passo ao veredito, salvar e reabrir |
| Acessibilidade | axe-core no Chromium, `npm run axe-check`, 3 viewports, falha em critical e serious |
| Visual e regressão | `npm run visual-check`, baselines `tests/visual/resultado-{desktop,tablet,mobile}.png`, overflow reprova |
| Performance | `npm run perf-budget`, gzip e CLS medidos no Chromium com teto |
| Frescor | `tests/frescor.test.js` e `npm run check:frescor` em workflow diário; falha ao vencer a validade das fontes |
| Segurança de DOM | `scripts/sem-innerhtml.mjs` e teste estático: zero innerHTML com dado externo |
| Carga e estresse | N/A, site estático sem servidor; entrada absurda tem teto e vira erro legível |
| SAST | Semgrep e CodeQL no CI, SARIF no code scanning |
| DAST | OWASP ZAP baseline contra o site ao vivo, `zap.yml` com falha em alerta alto |
| IAST | N/A, sem servidor para instrumentar |
| SCA e segredo | npm audit, Trivy, Dependency Review, Socket, SBOM, Gitleaks e TruffleHog |
| Fuzz e property-based | `npm run fuzz` com seed fixo: veredito nunca promete rastreio, sinal forte nunca vira sem sinal, contadores somam |
| Snapshot e golden | Baselines visuais e textos exatos de veredito e relatório |
| Responsivo | 3 viewports no gate visual, toque de pelo menos 44px, zoom sem perda |
| Offline e PWA | Service worker só do shell público, manifest instalável, conferência sem rede |
| Migração e backup | Chave de storage versionada; exportar e importar JSON testados |
| Caos e resiliência | Storage indisponível degrada com mensagem, sem quebrar a tela |
| Observabilidade | Uptime com issue, canário A49 com trava, nenhum dado pessoal em log |
| Aceitação | Seis passos, veredito sinal por sinal com fonte e data, caminho oficial digitado, roteiro Pix com MED, texto para a família, nunca pede código, CPF ou senha |
| Regressão e smoke | CI a cada push; achado corrigido vira teste, como a âncora total da URL do canário |
| i18n | pt-BR completo, linguagem simples |
| LGPD | Minimização: nada sai do aparelho, salvo é apagável e exportável pela pessoa |
| Pentest | Interno registrado em `docs/TESTE-ADVERSARIO.md`; sem pentest externo, superfície é PWA estático sem backend |
| Firmware e HIL | N/A, sem firmware nem hardware |

Lacuna aberta conhecida: nenhuma nesta matriz. Camada nova entra com teste
ou N/A justificado na mesma passada.
