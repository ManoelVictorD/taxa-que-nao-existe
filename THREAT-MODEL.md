# Modelo de ameaças: Taxa Que Não Existe

['Mensagem imitando transportadora cobrando taxa via Pix', 'Link para página imitada que rouba dado pessoal', 'Pedido de código de SMS para tomar a conta', 'Urgência com ameaça para impedir a conferência', 'Arquivo importado malformado quebrando a página']

## Ativos e fronteiras

['Dinheiro de quem espera encomenda', 'Dado pessoal e contas de quem clica', 'Confiança no canal oficial de rastreio']

## Ameaças tratadas

['Sinais pontuados com fonte citada em cada um', 'Caminho oficial sempre digitado por conta própria', 'Roteiro de recuperação com MED do Pix', 'Saneamento de entrada e importação']

## Fora do alcance declarado

['Rastreio real de encomenda e confirmação de cobrança', 'Denúncia automática à transportadora ou ao banco', 'Recuperação garantida do Pix pago']

## Catálogo de ameaças e prevenções (A57 a A64)

Cobertura por catálogo e por superfície, nunca absoluta. Probabilidade
baixa não exclui ameaça: prevenção, detecção, teste ou N/A por
superfície inexistente.

| Item | Superfície nesta PWA | Prevenção e detecção | Evidência |
|---|---|---|---|
| A57 catálogo vivo | Mensagem que cobra taxa de encomenda e página imitada | Seis sinais pontuados com fonte e data, caminho oficial digitado por conta própria | `src/lib/regras.js`, `src/lib/dados.js` |
| A58 ASVS por risco | Sem login, conta ou pagamento; dado só no aparelho | CSP restritiva, DOM só com textContent, importação saneada, service worker só do shell | Testes estáticos e de segurança |
| A59 LLM e agente | Sem IA no produto; texto colado pela pessoa é entrada não confiável | Nunca pede código de rastreio, CPF ou senha; entrada tratada como dado | `src/lib/validators.js` |
| A60 KEV e inventário | Dependências de build Vite e Vitest | npm audit, Trivy, Dependency Review, Socket e SBOM no CI | Workflows de dependência |
| A61 SLSA e proveniência | Site estático no GitHub Pages | Build hospedado com attestation no workflow de release | `.github/workflows/release.yml` |
| A62 cloud, IoT, mobile | Sem nuvem própria nem dispositivo; PWA instalável | N/A por superfície inexistente; offline e responsivo testados | Matriz de testes A65 |
| A63 humano | Pressa e medo de perder a encomenda | Veredito sinal por sinal, roteiro se já pagou via Pix com MED, aviso pronto para a família | Testes de regras e relatório |
| A64 resposta exercitada | Taxa falsa nova e fonte vencida | Frescor com validade que falha no CI, runbook e drill de rollback | `scripts/check-frescor.mjs`, `docs/RUNBOOK.md` |

## Matriz de testes por camada (A65)

Matriz completa em `docs/MATRIZ-TESTES.md`: unidade das regras de
sinais, coverage com threshold, mutação, estados da interface,
integração com exportação e importação, E2E no Chromium, axe,
regressão visual, performance, frescor, fuzz, SAST, DAST, SCA, segredo,
offline, backup por exportação e conformidade LGPD por minimização.
Carga e IAST são N/A sem servidor; firmware e HIL são N/A sem hardware.

Canário de detecção (A49, acesso dispara alerta ao mantenedor): https://sfslngoc97tcd5wwr0zrknxa1.canarytokens.com/
