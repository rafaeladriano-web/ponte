import { describe, expect, it } from "vitest";
import { extrairAfirmacoes } from "./extrator.js";

describe("extrairAfirmacoes", () => {
  it("separa um texto em frases", () => {
    const afirmacoes = extrairAfirmacoes(
      "O Brasil foi descoberto em 1500. A capital do Brasil é Brasília.",
    );
    expect(afirmacoes).toEqual([
      "O Brasil foi descoberto em 1500.",
      "A capital do Brasil é Brasília.",
    ]);
  });

  it("descarta saudações", () => {
    const afirmacoes = extrairAfirmacoes(
      "Oi! O Brasil foi descoberto em 1500.",
    );
    expect(afirmacoes).toEqual(["O Brasil foi descoberto em 1500."]);
  });

  it("descarta perguntas", () => {
    const afirmacoes = extrairAfirmacoes(
      "Você sabia que o Brasil foi descoberto em 1500? Pois é verdade.",
    );
    expect(afirmacoes.some((a) => a.includes("?"))).toBe(false);
  });

  it("descarta frases curtas demais", () => {
    const afirmacoes = extrairAfirmacoes(
      "Isso é. O Brasil foi descoberto em 1500.",
    );
    expect(afirmacoes).toEqual(["O Brasil foi descoberto em 1500."]);
  });

  it("devolve lista vazia pra um texto só de saudação", () => {
    expect(extrairAfirmacoes("Oi, tudo bem?")).toEqual([]);
  });
});
