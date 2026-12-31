# Design: Taxa Que Não Existe

## Identidade própria

Etiqueta de encomenda com carimbo de alerta: vermelho #7a1f1f, papel kraft #faf0dd, âmbar de carimbo #e8b04b, etiqueta girada com carimbos do golpe e medidor de sinais no veredito. Diferente da ameixa rosé do modelo em paleta e objeto central.

## Referências e decisões

Etiqueta de encomenda, carimbo de alerta e aviso de golpe de família. Adotado: etiqueta com carimbos e trilha de passos. Adaptado: medidor de sinais no lugar da fita de prazo. Rejeitado: etiqueta de presente, vale-troca e prazos 7, 30 e 90 do modelo.

## Estados e responsivo

Vazio com convite à conferência, carregando na importação, erro com alerta preservando o preenchido e sucesso com veredito, sinais, roteiro e texto pronto.

## Práticas de UX (ESP)

Jornada da tarefa principal: contar a mensagem e receber o veredito. Blueprint de serviço: formulário local, núcleo puro, resultado com roteiro. Percurso cognitivo: seis perguntas fechadas, sem campo de dado sensível. Divulgação progressiva: ajuda em popover, detalhe no resultado. Validação por tree testing registrada como hipótese.

## Arsenal aplicado (referência, decisão, evidência)

- GoogleChrome/workbox (arsenal, PWA/Web): service worker e cache offline como disciplina. Decisão: shell cacheado, dado só no aparelho e funcionamento offline. Evidência: `public/sw.js`, manifesto e teste de service worker em `tests/static.test.js`.
- microsoft/playwright (arsenal, Testes): teste no navegador real, não só unitário. Decisão: gates visuais, console e teclado no CI com baselines por viewport. Evidência: scripts de gate em `scripts/` e workflows do repositório.
