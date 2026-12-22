import { describe, expect, it } from "vitest";
import { carregarLicao, contarPalavras } from "./licao.js";
import { LIMITE_PALAVRAS_LICAO } from "./schema.js";

describe("carregarLicao (C1)", () => {
  it("carrega a lição 1 com título e desafio válidos", () => {
    const licao = carregarLicao(1);
    expect(licao.numero).toBe(1);
    expect(licao.titulo).toContain("O que a IA faz bem");
    expect(licao.desafio.rubrica.length).toBeGreaterThanOrEqual(3);
  });

  it("lança erro claro pra uma lição que não existe", () => {
    expect(() => carregarLicao(99)).toThrow(/não encontrada/);
  });
});

describe("Lição 1 — limite de palavras (C3)", () => {
  it(`tem no máximo ${LIMITE_PALAVRAS_LICAO} palavras no corpo`, () => {
    const licao = carregarLicao(1);
    const quantidade = contarPalavras(licao.corpo);
    expect(quantidade).toBeLessThanOrEqual(LIMITE_PALAVRAS_LICAO);
  });
});
