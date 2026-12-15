import { describe, expect, it } from "vitest";
import { gerarPainelHTML } from "./painel.js";

describe("gerarPainelHTML", () => {
  it("nunca referencia script ou link externos — abre sem internet", () => {
    const html = gerarPainelHTML([
      { criadoEm: "2026-01-01T10:00:00.000Z", nota: 20 },
      { criadoEm: "2026-01-02T10:00:00.000Z", nota: 60 },
    ]);
    expect(html).not.toMatch(/<script[^>]+src=/i);
    expect(html).not.toMatch(/<link[^>]+href=/i);
  });

  it("funciona sem nenhuma avaliação ainda", () => {
    const html = gerarPainelHTML([]);
    expect(html).toContain("Ainda sem avaliações registradas");
    expect(html).not.toMatch(/<script[^>]+src=/i);
  });

  it("mostra a nota média e a quantidade certa de avaliações", () => {
    const html = gerarPainelHTML([
      { criadoEm: "2026-01-01T10:00:00.000Z", nota: 0 },
      { criadoEm: "2026-01-02T10:00:00.000Z", nota: 100 },
    ]);
    expect(html).toContain(">2<");
    expect(html).toContain(">50<");
  });
});
