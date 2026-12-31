// ui.js - construção do DOM do resultado e dos salvos.
// Só createElement + textContent: nenhum innerHTML, nenhum dado do
// usuário vira marcação (baseline A9; payload <img onerror> é texto).

import { formatarData } from './lib/regras.js';

const CLASSE_VEREDITO = {
  'golpe-provavel': 'vale-vencido',
  desconfie: 'vale-confira',
  'parece-oficial': 'vale-dentro',
  'ja-pagou': 'vale-promessa',
};

const ROTULO_NIVEL = {
  grave: 'Sinal forte',
  atencao: 'Confira',
  ok: 'A seu favor',
};

function el(doc, tag, classe, texto) {
  const node = doc.createElement(tag);
  if (classe) node.className = classe;
  if (texto != null) node.textContent = texto;
  return node;
}

function fonteTexto(item) {
  return `${item.fonte} · conferido em ${formatarData(item.dataFonte)}`;
}

function detalheVeredito(resultado) {
  if (resultado.veredito === 'golpe-provavel') {
    return 'Os sinais batem com o golpe da taxa falsa: não pague, não clique e não responda. Confira a encomenda só no canal oficial da transportadora, digitado por conta própria.';
  }
  if (resultado.veredito === 'ja-pagou') {
    return 'Tempo importa: siga o roteiro de recuperação agora, começando pelo banco e pelo MED do Pix se pagou, ou pela troca de senhas se passou dado.';
  }
  if (resultado.veredito === 'desconfie') {
    return 'Há sinal de golpe nesta mensagem. Não use o link nem o contato dela: confira o rastreio no canal oficial digitado por conta própria antes de qualquer pagamento.';
  }
  return 'Nenhum sinal forte apareceu, mas a conferência segura continua sendo o canal oficial digitado por conta própria, nunca o link da mensagem.';
}

export function montarResultado(doc, entrada, resultado, callbacks = {}) {
  const raiz = el(doc, 'div', 'resultado');
  raiz.dataset.estado = 'sucesso';

  // O cartão do veredito: etiqueta de encomenda com o medidor de
  // sinais de golpe presentes na mensagem.
  const vale = el(doc, 'div', `veredito-cartao cartão do veredito ${CLASSE_VEREDITO[resultado.veredito]}`);
  vale.append(el(doc, 'p', 'vale-kicker', 'Conferência local · nenhum dado saiu do aparelho'));
  vale.append(el(doc, 'h3', 'veredito-titulo', resultado.rotulo));
  vale.append(el(doc, 'p', 'veredito-detalhe', detalheVeredito(resultado)));

  const fita = el(doc, 'div', 'fita-prazo');
  const total = 9;
  const rotuloFita = `Sinais de golpe: ${resultado.pontos} de ${total} pontos de sinal nesta mensagem`;
  fita.setAttribute('role', 'img');
  fita.setAttribute('aria-label', rotuloFita);
  const trilho = el(doc, 'div', 'fita-trilho');
  trilho.setAttribute('aria-hidden', 'true');
  const preenchido = el(doc, 'span', 'fita-decorrido');
  const pct = Math.min(100, Math.round((resultado.pontos / total) * 100));
  preenchido.style.width = `${pct}%`;
  trilho.append(preenchido);
  fita.append(trilho);
  const marcos = el(doc, 'div', 'fita-marcos');
  marcos.setAttribute('aria-hidden', 'true');
  marcos.append(
    el(doc, 'span', null, 'sem sinal'),
    el(doc, 'strong', null, `${resultado.pontos} ponto(s) de sinal`),
  );
  fita.append(marcos);
  fita.append(el(doc, 'p', 'fita-regra', 'Pix para liberar, valor perto de R$ 67, dado pedido, remetente imitado e pressa somam sinal.'));
  vale.append(fita);
  raiz.append(vale);

  raiz.append(el(doc, 'h3', 'subtitulo', 'Sinal por sinal'));
  const lista = el(doc, 'ul', 'sinais');
  for (const s of resultado.sinais) {
    const item = el(doc, 'li', `sinal sinal-${s.nivel}`);
    const cabeca = el(doc, 'p', 'sinal-cabeca');
    cabeca.append(el(doc, 'span', `selo selo-${s.nivel}`, ROTULO_NIVEL[s.nivel]), el(doc, 'strong', null, s.titulo));
    item.append(cabeca, el(doc, 'p', null, s.detalhe), el(doc, 'p', 'fonte-regra', fonteTexto(s)));
    lista.append(item);
  }
  raiz.append(lista);

  raiz.append(el(doc, 'h3', 'subtitulo', 'Lista de conferência antes de agir'));
  const conferencia = el(doc, 'ul', 'conferencia');
  for (const itemTexto of resultado.listaConferencia) conferencia.append(el(doc, 'li', null, itemTexto));
  raiz.append(conferencia);

  const caixaTexto = el(doc, 'div', 'texto-pronto');
  caixaTexto.append(el(doc, 'h3', 'subtitulo', 'Texto pronto para avisar a família'));
  caixaTexto.append(el(doc, 'p', 'texto-pronto-corpo', resultado.textoPronto));
  const btnTexto = el(doc, 'button', 'botao-secundario', 'Copiar texto pronto');
  btnTexto.type = 'button';
  btnTexto.addEventListener('click', () => callbacks.onCopiarTexto?.());
  caixaTexto.append(btnTexto);
  raiz.append(caixaTexto);

  if (resultado.blocoEscalada) {
    const caixa = el(doc, 'div', 'bloco-escalada');
    caixa.append(el(doc, 'h3', 'subtitulo', 'Recuperação: banco, MED e dado exposto'));
    const passos = el(doc, 'ol', 'passos');
    for (const p of resultado.blocoEscalada) {
      const item = el(doc, 'li', 'passo');
      item.append(el(doc, 'strong', null, p.titulo), el(doc, 'p', null, p.detalhe), el(doc, 'p', 'fonte-regra', fonteTexto(p)));
      passos.append(item);
    }
    caixa.append(passos);
    raiz.append(caixa);
  }

  raiz.append(el(doc, 'h3', 'subtitulo', 'Roteiro, passo a passo'));
  const roteiro = el(doc, 'ol', 'roteiro');
  for (const passo of resultado.roteiro) roteiro.append(el(doc, 'li', null, passo));
  raiz.append(roteiro);

  const alertas = el(doc, 'div', 'alertas');
  alertas.append(el(doc, 'h3', 'subtitulo', 'Antes de agir'));
  const listaAlertas = el(doc, 'ul', null);
  for (const alerta of resultado.alertas) listaAlertas.append(el(doc, 'li', null, alerta));
  alertas.append(listaAlertas);
  raiz.append(alertas);

  const acoes = el(doc, 'div', 'acoes-resultado');
  const btnSalvar = el(doc, 'button', 'botao-secundario', 'Salvar esta conferência');
  btnSalvar.type = 'button';
  btnSalvar.addEventListener('click', () => callbacks.onSalvar?.());
  const btnCopiar = el(doc, 'button', 'botao-secundario', 'Copiar resumo');
  btnCopiar.type = 'button';
  btnCopiar.addEventListener('click', () => callbacks.onCopiar?.());
  const btnImprimir = el(doc, 'button', 'botao-secundario', 'Imprimir / PDF');
  btnImprimir.type = 'button';
  btnImprimir.addEventListener('click', () => callbacks.onImprimir?.());
  acoes.append(btnSalvar, btnCopiar, btnImprimir);
  raiz.append(acoes);
  return raiz;
}

export function montarCarregando(doc, mensagem = 'Carregando…') {
  const caixa = el(doc, 'div', 'estado-carregando');
  caixa.dataset.estado = 'carregando';
  caixa.setAttribute('aria-busy', 'true');
  caixa.setAttribute('role', 'status');
  const barra = el(doc, 'div', 'skeleton skeleton-etiqueta');
  barra.setAttribute('aria-hidden', 'true');
  caixa.append(barra, el(doc, 'p', null, mensagem));
  return caixa;
}

export function montarVazio(doc) {
  const caixa = el(doc, 'div', 'estado-vazio');
  caixa.dataset.estado = 'vazio';
  caixa.append(
    el(doc, 'p', null, 'Nenhuma conferência ainda. Conte onde comprou, o motivo e a data do recebimento, e o resultado aparece aqui: qual regra vale, até quando, o que levar e o texto pronto para conferir a mensagem.'),
  );
  return caixa;
}

export function montarErro(doc, mensagens) {
  const caixa = el(doc, 'div', 'estado-erro');
  caixa.dataset.estado = 'erro';
  caixa.setAttribute('role', 'alert');
  caixa.append(el(doc, 'p', null, 'Confira o preenchimento:'));
  const lista = el(doc, 'ul', null);
  for (const m of mensagens) lista.append(el(doc, 'li', null, m));
  caixa.append(lista);
  return caixa;
}

export function montarSalvos(doc, casos, callbacks = {}) {
  if (!casos.length) {
    const vazio = el(doc, 'p', 'estado-vazio', 'Nada salvo ainda. Faça uma conferência e toque em "Salvar esta conferência".');
    vazio.dataset.estado = 'vazio';
    return vazio;
  }
  const lista = el(doc, 'ul', 'salvos');
  for (const caso of casos) {
    const item = el(doc, 'li', 'salvo');
    const texto = el(doc, 'span', 'salvo-texto', caso.rotulo);
    const btnAbrir = el(doc, 'button', 'botao-secundario', 'Abrir');
    btnAbrir.type = 'button';
    btnAbrir.addEventListener('click', () => callbacks.onAbrir?.(caso));
    const btnApagar = el(doc, 'button', 'botao-secundario', 'Apagar');
    btnApagar.type = 'button';
    btnApagar.addEventListener('click', () => callbacks.onApagar?.(caso));
    item.append(texto, btnAbrir, btnApagar);
    lista.append(item);
  }
  return lista;
}
