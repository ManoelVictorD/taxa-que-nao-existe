// A204 ESP-14 (2027-01-01): cobertura de ramificacoes de dataValida,
// diasEntre, somarDias, formatarData e avaliar (ISTQB CTFL v4.0).
// Ramificacoes: nao texto, formato errado, ano, mes e dia fora da
// faixa, data inexistente no calendario, data valida; diasEntre com
// data invalida e com diferenca; somarDias com dias nao inteiro;
// formatarData invalida; vereditos ja-pagou, golpe-provavel,
// desconfie e parece-oficial; entrada invalida.
import { describe, expect, it } from "vitest";
import { avaliar, dataValida, diasEntre, formatarData, somarDias } from "../src/lib/regras.js";

const OFICIAL = { canal: "email", remetente: "canal-oficial", pede: "nada",
  valor: "sem-valor", urgencia: "sem-pressa", jaPagou: "nao" };

describe("A204 ramificacoes de dataValida", () => {
  it("formas invalidas", () => {
    expect(dataValida(20270101)).toBe(false);
    expect(dataValida("01/01/2027")).toBe(false);
    expect(dataValida("1999-01-01")).toBe(false);
    expect(dataValida("2101-01-01")).toBe(false);
    expect(dataValida("2027-13-01")).toBe(false);
    expect(dataValida("2027-01-32")).toBe(false);
    expect(dataValida("2027-02-30")).toBe(false);
  });
  it("data valida, inclusive bissexto", () => {
    expect(dataValida("2027-01-01")).toBe(true);
    expect(dataValida("2028-02-29")).toBe(true);
  });
});

describe("A204 ramificacoes de dias e formato", () => {
  it("diasEntre invalido e valido", () => {
    expect(diasEntre("x", "2027-01-02")).toBeNull();
    expect(diasEntre("2027-01-01", "2027-01-11")).toBe(10);
    expect(diasEntre("2027-01-11", "2027-01-01")).toBe(-10);
  });
  it("somarDias e formatarData", () => {
    expect(somarDias("2027-01-01", 1.5)).toBeNull();
    expect(somarDias("invalida", 1)).toBeNull();
    expect(somarDias("2027-01-31", 1)).toBe("2027-02-01");
    expect(formatarData("invalida")).toBe("");
    expect(formatarData("2027-01-05")).toBe("05/01/2027");
  });
});

describe("A204 ramificacoes de avaliar", () => {
  it("entrada invalida", () => {
    const r = avaliar({ ...OFICIAL, pede: "talvez" });
    expect(r.ok).toBe(false); expect(r.erros.length).toBeGreaterThan(0);
  });
  it("quatro vereditos", () => {
    expect(avaliar({ ...OFICIAL, jaPagou: "pagou-pix" }).veredito).toBe("ja-pagou");
    expect(avaliar({ ...OFICIAL, remetente: "numero-desconhecido",
      pede: "pix-taxa", valor: "taxa-67" }).veredito).toBe("golpe-provavel");
    expect(avaliar({ ...OFICIAL, remetente: "numero-desconhecido",
      urgencia: "ameaca-prazo" }).veredito).toBe("desconfie");
    expect(avaliar(OFICIAL).veredito).toBe("parece-oficial");
  });
});
