import { describe, expect, it } from "vitest";
import { limitarEvidencia } from "./util.js";

describe("limitarEvidencia", () => {
  it("não mexe em textos com até 40 linhas", () => {
    const texto = Array.from({ length: 40 }, (_, i) => `linha ${i}`).join("\n");
    expect(limitarEvidencia(texto)).toBe(texto);
  });

  it("corta textos com mais de 40 linhas e avisa quantas sobraram", () => {
    const texto = Array.from({ length: 45 }, (_, i) => `linha ${i}`).join("\n");
    const resultado = limitarEvidencia(texto);
    expect(resultado.split("\n")).toHaveLength(41); // 40 + a linha de aviso
    expect(resultado).toContain("+5 linhas cortadas");
  });
});
