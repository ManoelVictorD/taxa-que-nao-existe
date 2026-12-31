// validators.js - validação e saneamento de tudo que entra de fora.
// Dado ruim vira erro legível, nunca exceção nem tela quebrada.

import { validarEntrada } from './regras.js';
import { OPCOES } from './dados.js';

const MAX_TEXTO = 120;

export function textoSeguro(valor, max = MAX_TEXTO) {
  if (typeof valor !== 'string') return '';
  return valor.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, max);
}

export function normalizarEntrada(bruto) {
  if (!bruto || typeof bruto !== 'object' || Array.isArray(bruto)) return null;
  const entrada = {};
  for (const campo of Object.keys(OPCOES)) {
    entrada[campo] = OPCOES[campo].includes(bruto[campo]) ? bruto[campo] : '';
  }
  entrada.remetenteTexto = textoSeguro(bruto.remetenteTexto, 60);
  return validarEntrada(entrada).length === 0 ? entrada : null;
}

export function lerParametros(busca) {
  const params = new URLSearchParams(typeof busca === 'string' ? busca : '');
  return { exemplo: params.get('exemplo') === '1' };
}
