import { describe, expect, it } from "vitest";
import {
  calcularLimiteUsado,
  gerarRelatorio,
  projetarFaturamentoAnual,
  proximoPrazoDASNSimei,
  proximoVencimentoDAS,
  VALORES_MEI_2026,
} from "./mei.mjs";

describe("calcularLimiteUsado", () => {
  it("calcula percentual usado e quanto ainda cabe, dentro do limite", () => {
    const r = calcularLimiteUsado(40500); // metade do limite de 81000
    expect(r.percentualUsado).toBeCloseTo(50, 5);
    expect(r.dentroDoLimite).toBe(true);
    expect(r.dentroDaTolerancia).toBe(true);
    expect(r.estourouTolerancia).toBe(false);
    expect(r.valorRestanteAteLimite).toBeCloseTo(40500, 5);
  });

  it("acusa quando passou do limite normal mas ainda está na tolerância de 20%", () => {
    const r = calcularLimiteUsado(90000); // > 81000, mas <= 97200 (81000*1.2)
    expect(r.dentroDoLimite).toBe(false);
    expect(r.dentroDaTolerancia).toBe(true);
    expect(r.estourouTolerancia).toBe(false);
  });

  it("acusa quando estourou até a tolerância de 20%", () => {
    const r = calcularLimiteUsado(100000);
    expect(r.dentroDaTolerancia).toBe(false);
    expect(r.estourouTolerancia).toBe(true);
  });
});

describe("projetarFaturamentoAnual", () => {
  it("projeta linearmente a partir da média mensal", () => {
    expect(projetarFaturamentoAnual(20000, 4)).toBeCloseTo(60000, 5); // 5000/mes * 12
  });

  it("recusa número de meses fora de 1-12", () => {
    expect(() => projetarFaturamentoAnual(1000, 0)).toThrow();
    expect(() => projetarFaturamentoAnual(1000, 13)).toThrow();
  });
});

describe("proximoVencimentoDAS", () => {
  it("se ainda não passou o dia 20, o vencimento é neste mês", () => {
    const data = new Date(Date.UTC(2026, 10, 5)); // 5 de novembro
    expect(proximoVencimentoDAS(data).toISOString().slice(0, 10)).toBe(
      "2026-11-20",
    );
  });

  it("se já passou o dia 20, o vencimento é no mês seguinte", () => {
    const data = new Date(Date.UTC(2026, 10, 25)); // 25 de novembro
    expect(proximoVencimentoDAS(data).toISOString().slice(0, 10)).toBe(
      "2026-12-20",
    );
  });
});

describe("proximoPrazoDASNSimei", () => {
  it("se ainda não passou 31 de maio, o prazo é neste ano", () => {
    const data = new Date(Date.UTC(2026, 1, 1)); // 1 de fevereiro
    expect(proximoPrazoDASNSimei(data).toISOString().slice(0, 10)).toBe(
      "2026-05-31",
    );
  });

  it("se já passou 31 de maio, o prazo é no ano seguinte", () => {
    const data = new Date(Date.UTC(2026, 7, 1)); // 1 de agosto
    expect(proximoPrazoDASNSimei(data).toISOString().slice(0, 10)).toBe(
      "2027-05-31",
    );
  });
});

describe("VALORES_MEI_2026", () => {
  it("tem o limite e os valores de DAS esperados (ainda sujeitos a [VERIFICAR])", () => {
    expect(VALORES_MEI_2026.limiteFaturamentoAnual).toBe(81000);
    expect(VALORES_MEI_2026.das.servicos).toBeCloseTo(86.05, 2);
  });
});

describe("gerarRelatorio", () => {
  it("inclui as seções de limite, prazos e checklists", () => {
    const relatorio = gerarRelatorio(40000, new Date(Date.UTC(2026, 10, 5)));
    expect(relatorio).toContain("=== Limite de faturamento ===");
    expect(relatorio).toContain("=== Próximos prazos ===");
    expect(relatorio).toContain("=== Checklist mensal ===");
    expect(relatorio).toContain("=== Checklist anual ===");
    expect(relatorio).toContain("Próximo DAS: 2026-11-20");
  });
});
