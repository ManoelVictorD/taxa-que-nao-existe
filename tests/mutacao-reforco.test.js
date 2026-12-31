import { describe, it, expect } from 'vitest';
import { avaliar, diasEntre, somarDias, dataValida, validarEntrada, sinaisAplicaveis } from '../src/lib/regras.js';
import { normalizarEntrada } from '../src/lib/validators.js';

const base = {
  canal: 'sms', remetente: 'nome-parecido', pede: 'pix-taxa',
  valor: 'taxa-67', urgencia: 'ameaca-prazo', jaPagou: 'nao', remetenteTexto: '',
};

describe('reforço de mutação', () => {
  it('pesos exatos por sinal', () => {
    const por = Object.fromEntries(sinaisAplicaveis(base).map((s) => [s.id, s.peso]));
    expect(por).toEqual({ 'pix-taxa': 3, 'taxa-67': 2, 'nome-parecido': 2, urgencia: 2 });
    expect(avaliar(base).pontos).toBe(9);
  });
  it('limiares de veredito', () => {
    const leve = { ...base, remetente: 'canal-oficial', pede: 'clicar-link', valor: 'sem-valor', urgencia: 'sem-pressa' };
    expect(avaliar(leve).veredito).toBe('parece-oficial');
    expect(avaliar({ ...leve, urgencia: 'ameaca-prazo' }).veredito).toBe('desconfie');
    expect(avaliar({ ...leve, pede: 'pix-taxa', urgencia: 'ameaca-prazo' }).veredito).toBe('golpe-provavel');
  });
  it('datas fronteira', () => {
    expect(dataValida('2024-02-29')).toBe(true);
    expect(dataValida('2026-02-29')).toBe(false);
    expect(somarDias('2026-12-31', 1)).toBe('2027-01-01');
    expect(diasEntre('2027-01-01', '2026-12-31')).toBe(-1);
  });
  it('validação por campo', () => {
    for (const campo of ['canal', 'remetente', 'pede', 'valor', 'urgencia', 'jaPagou']) {
      expect(validarEntrada({ ...base, [campo]: 'x' })).toHaveLength(1);
      expect(normalizarEntrada({ ...base, [campo]: 'x' })).toBeNull();
    }
    expect(normalizarEntrada(base)).toEqual(base);
  });
});
