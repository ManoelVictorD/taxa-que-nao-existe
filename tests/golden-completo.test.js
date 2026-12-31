import { describe, it, expect } from 'vitest';
import { avaliar } from '../src/lib/regras.js';
import { montarRelatorio } from '../src/lib/relatorio.js';
import { normalizarEntrada, lerParametros, textoSeguro } from '../src/lib/validators.js';
import { lerCasos, salvarCaso, apagarCaso, exportarCasos, importarCasos, CHAVE } from '../src/lib/store.js';
import { OPCOES } from '../src/lib/dados.js';

describe('golden completo: todas as combinações', () => {
  it('toda combinação válida avalia e relata sem exceção', () => {
    let total = 0;
    for (const canal of OPCOES.canal)
      for (const remetente of OPCOES.remetente)
        for (const pede of OPCOES.pede)
          for (const valor of OPCOES.valor)
            for (const urgencia of OPCOES.urgencia)
              for (const jaPagou of OPCOES.jaPagou) {
                const entrada = { canal, remetente, pede, valor, urgencia, jaPagou, remetenteTexto: '' };
                const r = avaliar(entrada, '2026-12-31');
                expect(r.ok).toBe(true);
                expect(montarRelatorio(entrada, r)).toContain(r.rotulo);
                total += 1;
              }
    expect(total).toBe(5 * 3 * 5 * 3 * 2 * 3);
  });
  it('lixo normaliza para null e texto seguro corta', () => {
    for (const lixo of [null, undefined, 42, 'x', [], {}, { canal: 'sms' }]) {
      expect(normalizarEntrada(lixo)).toBeNull();
    }
    expect(textoSeguro('  a\u0000b  ')).toBe('ab');
    expect(lerParametros('?exemplo=1')).toEqual({ exemplo: true });
    expect(lerParametros('?exemplo=0')).toEqual({ exemplo: false });
  });
  it('salvar, ler, exportar, importar e apagar', () => {
    const dados = new Map();
    const s = {
      getItem: (k) => dados.get(k) ?? null,
      setItem: (k, v) => dados.set(k, v),
      removeItem: (k) => dados.delete(k),
    };
    const entrada = { canal: 'sms', remetente: 'nome-parecido', pede: 'pix-taxa', valor: 'taxa-67', urgencia: 'ameaca-prazo', jaPagou: 'nao', remetenteTexto: '' };
    expect(salvarCaso(s, { id: 'a', rotulo: 'Caso', salvoEm: '2026-12-31', entrada }).ok).toBe(true);
    expect(lerCasos(s)).toHaveLength(1);
    const exportado = exportarCasos(lerCasos(s));
    expect(importarCasos(exportado).ok).toBe(true);
    expect(apagarCaso(s, 'a').ok).toBe(true);
    expect(lerCasos(s)).toHaveLength(0);
    expect(CHAVE).toContain('taxa-que-nao-existe');
  });
});
