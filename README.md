# Taxa Que Não Existe

PWA gratuita e offline que confere os sinais da mensagem que cobra taxa para liberar encomenda, mostra o caminho oficial de rastreio e o roteiro de recuperação se já pagou. Sem pedir código de rastreio, CPF ou senha.

Demo: https://manoelvictord.github.io/taxa-que-nao-existe/

## A dor

Em dezembro de 2026, sites imitando os Correios cobraram cerca de R$ 67 via Pix para liberar encomenda, com roubo de dado pessoal (A Gazeta). A Serasa Experian contou 50,3 mil tentativas de fraude no comércio eletrônico de 1º a 14/11/2026. Quem espera encomenda de Natal recebe a mensagem com pressa e paga a taxa que não existe.

## O que faz

['Verificação guiada em 6 passos: canal, remetente, o que pede, valor, urgência e se já pagou', 'Veredito sinal por sinal com fonte e data: golpe provável, desconfie, sem sinal ou roteiro de recuperação', 'Caminho oficial de rastreio digitado por conta própria, nunca pelo link da mensagem', 'Roteiro se já pagou via Pix: banco e MED, boletim e aviso à família', 'Roteiro se passou dado: senhas, verificação em duas etapas e vigilância', 'Texto pronto para avisar a família e resumo copiável', 'Conferências salvas só no aparelho, com exportação e importação']

## Como usar

Abra a página, conte como a mensagem chegou e confira os sinais. Não informe código de rastreio, CPF ou senha: a ferramenta não pede nenhum dos três. Instale como PWA para usar offline.

## Limites honestos

Ferramenta educativa e local: não rastreia encomenda, não confirma cobrança real e não tem vínculo com transportadora ou governo. Cobrança real só se confirma no canal oficial.

## Fontes e frescor

A Gazeta, levantamento de dezembro/2026 (taxa de cerca de R$ 67 via Pix); Serasa Experian, 50,3 mil tentativas de fraude de 1º a 14/11/2026. Conferidas em 31/12/2026, frescor válido até 31/03/2027 com teste que falha ao vencer.

## Desenvolvimento

JavaScript puro com Vite, PWA offline, suite Vitest com cobertura, mutação, fuzz, design-lint, orçamento de performance e gates visuais do modelo sem rebaixar.

## Segurança e privacidade

100% local: nenhum dado sai do aparelho, sem analytics, sem telemetria, CSP restritiva, DOM só com textContent, importação saneada e service worker só do shell. Nunca pede código, CPF ou senha.

Canário de detecção (A49): https://sfslngoc97tcd5wwr0zrknxa1.canarytokens.com/

Licença MIT. Feito por Manoel Victor Duarte.
